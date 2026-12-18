# Run from the repository root after a regular Jekyll build.
require "date"
require "yaml"
require "rexml/document"

root = ARGV.fetch(0, "_site")
kinds = YAML.safe_load(File.read("_data/topics.yml")).keys
slugs = {}
Dir.glob("{_posts,_drafts}/**/*", File::FNM_EXTGLOB).each do |path|
  next unless File.file?(path)
  abort "Expected Markdown under _posts or _drafts: #{path}" unless path.end_with?(".md")
  abort "Post exceeds 256 KiB: #{path}" if File.size(path) > 256 * 1024
  name = File.basename(path, ".md")
  if path.start_with?("_posts/")
    date = name[/\A\d{4}-\d{2}-\d{2}(?=-)/]
    abort "Missing date: #{path}" unless date
    Date.iso8601(date)
    name = name.delete_prefix(date + "-")
  end
  abort "Use a lowercase slug: #{path}" unless name.match?(/\A[a-z0-9]+(-[a-z0-9]+)*\z/)
  abort "Duplicate slug: #{name}" if slugs[name]
  slugs[name] = path
  header = File.read(path)[/\A---\r?\n(.*?)^---\s*$/m, 1]
  abort "Missing front matter: #{path}" unless header
  meta = YAML.safe_load(header, permitted_classes: [Date]) || {}
  abort "Missing title: #{path}" if meta["title"].to_s.strip.empty?
  abort "Unknown kind: #{path}" unless kinds.include?(meta.fetch("kind", "notes"))
  abort "Use _drafts/ or published: false: #{path}" if meta["draft"]
  %w[tags keywords].each do |key|
    abort "Use an array for #{key}: #{path}" if meta.key?(key) && !meta[key].is_a?(Array)
  end
end

Dir.glob("assets/blog/**/*").each do |path|
  next unless File.file?(path)
  abort "Only blog images are allowed: #{path}" unless path.match?(/\.(webp|avif|png|jpe?g|svg|gif)\z/i)
  limit = path.downcase.end_with?(".svg") ? 100 : 300
  abort "Image exceeds #{limit} KiB: #{path}" if File.size(path) > limit * 1024
end

archive = File.read(File.join(root, "blog/index.html"))
feed = REXML::Document.new(File.read(File.join(root, "blog/feed.xml")))
items = feed.get_elements("rss/channel/item").map { |item| item.elements["link"].text }
paths = archive.scan(%r{<h2><a href="(/blog/posts/[^"]+/)"}).flatten
abort "Archive and feed disagree" unless items.map { |url| url.sub(%r{^https?://[^/]+}, "") } == paths.first(20)
paths.each do |url|
  abort "Missing page: #{url}" unless File.file?(File.join(root, url, "index.html"))
end
%w[_drafts _writing _tools].each do |dir|
  abort "Private files in build: #{dir}" if File.exist?(File.join(root, dir))
end
puts "Blog OK: #{paths.size} posts, #{items.size} feed entries."

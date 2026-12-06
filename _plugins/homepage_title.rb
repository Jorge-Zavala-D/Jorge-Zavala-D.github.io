# frozen_string_literal: true

require "cgi"

# Site-only metadata: keep the theme's navigation label and site name unchanged.
Jekyll::Hooks.register :pages, :post_render do |page|
  title = page.data["seo_title"]
  next unless page.url == "/" && title.is_a?(String) && !title.empty?

  page.output.sub!(%r{<title>[^<]*</title>}i) { "<title>#{CGI.escapeHTML(title)}</title>" }
end

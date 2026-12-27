source 'https://rubygems.org'

gem 'jekyll'

# Core plugins that directly affect site building
group :jekyll_plugins do
    gem 'jekyll-archives-v2'
    gem 'jekyll-cache-bust'
    gem 'jekyll-email-protect'
    gem 'jekyll-feed'
    gem 'jekyll-get-json'
    gem 'jekyll-imagemagick'
    gem 'jekyll-jupyter-notebook'
    gem 'jekyll-link-attributes'
    gem 'jekyll-minifier'
    gem 'jekyll-paginate-v2'
    gem 'jekyll-regex-replace'
    gem 'jekyll-scholar'
    gem 'jekyll-sitemap'
    gem 'jekyll-socials'
    gem 'jekyll-tabs'
    gem 'jekyll-terser', :git => "https://github.com/RobertoJBeltran/jekyll-terser.git"
    gem 'jekyll-toc'
    gem 'jekyll-twitter-plugin'
    gem 'jemoji'

    gem 'classifier-reborn'  # used for content categorization during the build
end

# Gems for development or external data fetching (outside :jekyll_plugins)
group :other_plugins do
    gem 'resolv', '~> 0.3.2' # patched DNS resolver for Ruby 3.3
    gem 'net-imap', '~> 0.5.15' # patched replacement for Ruby's bundled IMAP gem
  gem 'psych', '= 5.5.4' # patched replacement for Ruby's bundled YAML parser
  gem 'rdoc', '= 8.2.0' # patched replacement for Ruby's bundled documentation tool
    gem 'observer'       # used by jekyll-scholar
    gem 'ostruct'        # used by jekyll-twitter-plugin
    # gem 'terser'         # used by jekyll-terser
    # gem 'unicode_utils' -- should be already installed by jekyll
    # gem 'webrick' -- should be already installed by jekyll
end

# Gems for al-folio plugins
group :al_folio_plugins do
    gem 'al_folio_core', '= 1.0.11'
    gem 'al_icons', '= 1.0.0'
    gem 'al_folio_cv', '= 1.0.0'
    gem 'al_folio_distill', '= 1.0.2'
    gem 'al_folio_upgrade', '= 1.0.3'
    gem 'al_folio_bootstrap_compat', '= 1.0.0'
    gem 'al_cookie', '= 1.0.0'

    gem 'al_analytics', '= 1.0.0'
    # Upstream compatibility change only; permits security-patched Active Support 8.
    gem 'al_citations', '= 1.0.1', git: 'https://github.com/al-org-dev/al-citations.git', ref: 'ef8ab02fbd4f1383d5126616be02afd985f3b355'
    gem 'al_ext_posts', '= 1.0.1'
    gem 'al_search', '= 1.0.2'
    gem 'al_charts', '= 1.0.1'
    gem 'al_math', '= 1.0.1'
    gem 'al_comments', '= 1.0.0'
    gem 'al_newsletter', '= 1.0.0'
end

source "https://rubygems.org"

# Plain Jekyll 4 (built by .github/workflows/pages.yml), not the github-pages gem,
# so non-whitelisted plugins like jektex can run.
gem "jekyll", "~> 4.4"

group :jekyll_plugins do
  gem "jekyll-remote-theme", "~> 0.6"
  gem "jekyll-feed", "~> 0.18"
  gem "jekyll-seo-tag", "~> 2.9"
  # Exact pin: jektex 0.2.0 bundles KaTeX 0.17.0, and the KaTeX CSS link in
  # _includes/head.html must match that version. Bump both together.
  gem "jektex", "0.2.0"
end

# Local builds on Windows: timezone data for `timezone: America/New_York`.
platforms :windows, :jruby do
  gem "tzinfo", ">= 1", "< 3"
  gem "tzinfo-data"
end

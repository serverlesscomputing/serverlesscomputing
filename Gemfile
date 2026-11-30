source "https://rubygems.org"

# ---------------------------------------------------------------------------
# Matches what GitHub Pages actually builds this site with.
# Source of truth: https://pages.github.com/versions/
#
#   github-pages 232  ->  jekyll 3.10.0, liquid 4.0.4, kramdown 2.4.0,
#                         jekyll-sass-converter 1.5.2, safe_yaml 1.0.5, ...
#   Ruby 3.3.4        ->  see .ruby-version
#
# This repo has no .github/workflows, so the classic GitHub Pages build is in
# use and it IGNORES this Gemfile entirely - GitHub uses its own pinned set.
# These pins exist so that a LOCAL preview behaves like production.
#
# Why the versions are pinned exactly rather than left to float:
#   * unconstrained, bundler resolves github-pages to 222 -> jekyll 3.9.0 ->
#     liquid 4.0.3, which calls Object#tainted?, removed in Ruby 3.2.
#   * jekyll-include-cache floats to 0.3.2, but GitHub Pages ships 0.2.1.
# ---------------------------------------------------------------------------

gem "github-pages", "232", group: :jekyll_plugins

group :jekyll_plugins do
  # Version as shipped by GitHub Pages; it is a supported plugin but is not a
  # dependency of the github-pages gem, so it needs its own pin.
  gem "jekyll-include-cache", "0.2.1"
end

# ---------------------------------------------------------------------------
# Local-only. None of the below is part of the GitHub Pages dependency set.
# ---------------------------------------------------------------------------

# `jekyll serve` needs a web server; webrick left the stdlib in Ruby 3.0.
# GitHub Pages only builds, never serves, so it has no equivalent.
gem "webrick", "~> 1.7"

# Ruby 3.4 removed these from the default gems. On Ruby 3.3.4 - the version
# GitHub Pages uses, and the one pinned in .ruby-version - they are still
# stdlib, so this block is skipped and the bundle matches production exactly.
# It only activates if you build on a newer Ruby, where jekyll/liquid would
# otherwise fail with "cannot load such file -- csv".
#
# Ruby 4.x does not work at all, at any version of these pins: commonmarker,
# pulled in by github-pages, declares required_ruby_version ">= 2.6, < 4.0".
if Gem::Version.new(RUBY_VERSION) >= Gem::Version.new("3.4")
  gem "csv"
  gem "bigdecimal"
  gem "base64"
  gem "logger"
  gem "ostruct"
  gem "mutex_m"
  gem "drb"
end

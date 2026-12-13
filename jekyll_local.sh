export PATH="/opt/homebrew/opt/ruby@3.3/bin:$PATH"
echo "Expected ruby 3.3.14 (2026-11-19 revision f4c37f481b) [arm64-darwin24]"
ruby -v
bundle install
bundle exec jekyll serve --livereload --config _config.yml,_config.local.yml

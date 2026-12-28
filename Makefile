.PHONY: all
all: html

.PHONY: help
help:
	@echo "Please use \`make <target>' where <target> is one of the following:"
	@echo ""
	@echo " all             Build the standalone HTML files (alias for 'html')."
	@echo " dev             Start the Astro development server with live reload."
	@echo " html            Build standalone HTML files in dist/."
	@echo " doc             Alias for 'html'."
	@echo " serve           Preview the production build locally."
	@echo " clean           Remove node_modules and dist/."

node_modules: package.json
	npm install

.PHONY: dev
dev: node_modules
	npm run dev

.PHONY: html
html: node_modules
	npx astro build
	@echo
	@echo "Build finished. The HTML pages are in dist/."

.PHONY: doc
doc: html

.PHONY: serve
serve: node_modules
	npm run preview

.PHONY: clean
clean:
	rm -rf node_modules dist .astro

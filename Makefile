# Standard commands for the web demo (Vite + Playwright).
# These wrap npm scripts so contributors and the coding agent use one interface.

.DEFAULT_GOAL := help
.PHONY: help install dev build preview verify clean

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) \
		| awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-10s\033[0m %s\n", $$1, $$2}'

install: ## Install npm deps and the Playwright Chromium browser
	npm install
	npx playwright install --with-deps chromium

# Auto-install npm deps when node_modules is missing or package files changed.
# Other targets depend on this so `make build` works right after `make clean`.
node_modules: package.json package-lock.json
	npm install
	@touch node_modules

dev: node_modules ## Start the Vite dev server (http://localhost:5173)
	npm run dev

build: node_modules ## Type-check and build the self-contained standalone demo into dist-standalone/
	npm run build

preview: node_modules ## Serve the built dist/ bundle (http://localhost:4173)
	npm run preview

verify: node_modules ## Build, then run the Playwright flow + capture screenshots/
	npm run verify

clean: ## Remove build output, screenshots, generated config/tsc artifacts, and installed deps
	rm -rf dist dist-standalone screenshots/*.png node_modules \
		vite.config.js vite.config.d.ts *.tsbuildinfo

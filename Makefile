# Makefile

.PHONY: build up down logs

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

# Report and packaging targets for the course deliverable
.PHONY: report package

# Generate PDF report (requires pandoc + xelatex). Produces docs/REPORT.pdf
report:
	@echo "Generating PDF report (docs/REPORT.pdf) with pandoc..."
	@pandoc docs/REPORT.md \
		--pdf-engine=xelatex \
		-V mainfont="Calibri" \
		-V fontsize=11pt \
		-V geometry:margin=2cm \
		-V header-includes='{"\\usepackage{setspace}\\n\\setstretch{1.5}"}' \
		-o docs/REPORT.pdf || (echo "pandoc failed - ensure pandoc and a LaTeX engine (xelatex) are installed"; exit 1)

# Create deliverable ZIP containing app files plus infra/docker-compose.yml
package:
	@echo "Creating deliverable ZIP: deliverable.zip"
	@rm -f deliverable.zip
	@zip -r deliverable.zip . -x '*.git*' -x 'node_modules/*' -x '*/node_modules/*' -x 'deliverable.zip' || (echo "zip failed - ensure zip is installed"; exit 1)
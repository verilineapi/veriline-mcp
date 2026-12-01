# Changelog

All notable changes to `@verilineapi/mcp` are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.1.0] - 2026-12-02

### Added

- Five tools for the two batch 2 APIs now live on API.market (11 tools total):
  - `extract_page_markdown` — `GET /v1/extract` (Webpage to Clean Markdown & Metadata)
  - `extract_page_metadata` — `GET /v1/metadata` (same product)
  - `get_sec_company` — `GET /v1/company/{ticker_or_cik}` (SEC EDGAR Clean Company Financials)
  - `get_sec_financials` — `GET /v1/financials/{ticker_or_cik}` (same product)
  - `get_sec_filings` — `GET /v1/filings/{ticker_or_cik}` (same product)
- Optional env overrides `VERILINE_WEB_MARKDOWN_BASE` / `VERILINE_WEB_MARKDOWN_KEY` and `VERILINE_SEC_FINANCIALS_BASE` / `VERILINE_SEC_FINANCIALS_KEY`.
- Tool descriptions note that oversized markdown pages may set `truncated: true`.
- Optional GitHub Actions publish workflow (manual `workflow_dispatch` only; not enabled on push or tags).

### Confirmed

- Batch 2 product slugs `webpage-to-markdown` and `sec-edgar-financials` confirmed against the live store pages on 2 Dec 2026 (Australia/Brisbane). Default `VERILINE_API_BASE` and buyer header `x-api-market-key` were already confirmed on 26 Nov 2026.

## [1.0.0] - 2026-11-25

### Added

- Thin stdio MCP server (optional streamable HTTP) wrapping the three Veriline APIs sold on API.market.
- Six tools, one per endpoint:
  - `audit_email_deliverability` — `GET /v1/audit`
  - `validate_vat` — `GET /v1/validate/vat`
  - `lookup_lei` — `GET /v1/lookup/lei`
  - `validate_iban` — `GET /v1/validate/iban`
  - `get_npi` — `GET /v1/npi/{number}`
  - `search_npi` — `GET /v1/npi/search`
- Configurable host and auth: `VERILINE_API_KEY`, `VERILINE_API_BASE`, `VERILINE_AUTH_HEADER`, and per-product base/key overrides.
- 5 second default request timeout, clean JSON error mapping, secret redaction in error payloads.
- `server.json` for the Official MCP Registry (`io.github.verilineapi/veriline-mcp`).

[1.1.0]: https://github.com/verilineapi/veriline-mcp/releases/tag/v1.1.0
[1.0.0]: https://github.com/verilineapi/veriline-mcp/releases/tag/v1.0.0

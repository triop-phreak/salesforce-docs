---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ed155e9128ecf6856446b9ff496eb16b4bdcc73ece59146e291307886301d29
title: UIBundle Engine (Dev Preview)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/engine-uibundle.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-uibundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 393cbddc22173bbcda0253b14605eb3b7735dd3a2467bc04959abc2936e2848a
products:
  - Salesforce Platform
---
# UIBundle Engine (Dev Preview)

The UIBundle engine validates the integrity of compiled JavaScript output against its submitted source. It verifies that the production JavaScript that you ship matches the raw source files that you submit for review.

Use this command to select the rules of the UIBundle engine. 

```bash
sf code-analyzer run --rule-selector uibundle
```
## How the UIBundle Engine Works

To verify that the compiled JavaScript in `dist/` traces back to your source code, the Salesforce Code Analyzer reads the sourcemaps that your build tool emits. Sourcemaps are required for the analyzer to run its UIBundle checks.

The engine analyzes your workspace in these steps:

1. Detects bundle roots by looking for `ui-bundle.json` files, `*.uibundle-meta.xml` files, or `dist/` directories.
2. Parses the production JavaScript in `dist/` and the raw files in `src/` into abstract syntax trees (ASTs).
3. Compares the AST node mappings between the two outputs to confirm that the submitted source matches the shipped code.

If the compiled output doesn't map back to the submitted source, the engine reports a violation.

## Available UIBundle Rules

To view details about the UIBundle rules included with Code Analyzer, run this command:

```bash
sf code-analyzer rules --rule-selector uibundle --view detail
```

To learn how to change rule settings, such as severity or tags, see [Customize Your Configuration](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.md). The examples modify ESLint and Regex rules, but the process is the same for UIBundle rules.

## Run a Scan

Include both the `src/` directory and the compiled `dist/` directory in your workspace so that the engine can compare them.

To run a scan using the UIBundle engine, use the `uibundle` rule selector:

```bash
sf code-analyzer run \
  --rule-selector uibundle \
  --workspace . \
  --output-file uibundle-results.json
```
## Configure the UIBundle Engine

To customize the UIBundle engine, add settings under the `uibundle` key in the `engines` section of your `code-analyzer.yml` file. To turn off the engine, set `disable_engine` to `true`.

```yaml
engines:
  uibundle:
    disable_engine: true
```

For details, see [Customize Your Configuration](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.md).

## See Also

- [Customize Your Configuration](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.md)
- [CI/CD Integration](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/ci-cd.md)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1017937491f6a65f6fa70b31d503e51cfbc478f18eb34ab8fdca8c4df45fa9c6
title: code-analyzer run
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/code-analyzer/cli_reference_code-analyzer_run.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_code-analyzer_run.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78da85be48e1c5bac6e3096c31f55c154fc754af6ecd9b8c56c4470930616ac0
products:
  - Salesforce Platform
---


# code-analyzer run

Analyze your code with a selection of rules to ensure good coding practices.

## Description for code-analyzer run

You can scan your codebase with the recommended rules. Or use flags to filter the rules based on engines (such as "retire-js" or "eslint"), rule names, tags, and more.

If you want to preview the list of rules before you actually run them, use the `code-analyzer rules` command, which also has the `--config-file`, `--rule-selector`, `--target`, and `--workspace` flags that together define the list of rules to be run.

We're continually improving Salesforce Code Analyzer. Tell us what you think! Give feedback at https://sfdc.co/CodeAnalyzerFeedback.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--config-file` | `-c` | **Type:** Value<br><br>Path to the configuration file used to customize the engines and rules.<br><br>Code Analyzer has an internal default configuration for its rule and engine properties. If you want to override these defaults, you can create a Code Analyzer configuration file.<br><br>We recommend that you name your Code Analyzer configuration file `code-analyzer.yml` or `code-analyzer.yaml` and put it at the root of your workspace. You then don't need to use this flag when you run the `code-analyzer run` command from the root of your workspace, because it automatically looks for either file in the current folder, and if found, applies its rule overrides and engine settings. If you want to name the file something else, or put it in an alternative folder, then you must specify this flag.<br><br>To help you get started, use the `code-analyzer config` command to create your first Code Analyzer configuration file. With it, you can change the severity of an existing rule, change a rule's tags, and so on. Then use this flag to specify the file so that the command takes your customizations into account. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--include-fixes` | N/A | **Type:** Boolean<br><br>Include fix data for violations when available.<br><br>When enabled, the output includes fix information for violations that have auto-fixes available. Each fix contains a code location and the replacement code. This flag may increase analysis time because engines must perform additional processing to compute fixes. |
| `--include-suggestions` | N/A | **Type:** Boolean<br><br>Include suggestion data for violations when available.<br><br>When enabled, the output includes suggestion information for violations that have suggestions available. Each suggestion contains a code location and a message describing the suggested change. |
| `--no-suppressions` | N/A | **Type:** Boolean<br><br>Disable processing of inline and bulk suppression markers.<br><br>When specified, any inline suppression markers (code-analyzer-suppress, code-analyzer-suppress-line, and code-analyzer-suppress-next-line) found in targeted files are ignored and any suppressions supplied by your Code Analyzer configuration file are ignored so that no violations are suppressed by them.<br><br>Note: If you have a `code-analyzer.yml` or `code-analyzer.yaml` configuration file with the `suppressions.disable_suppressions` field, the configuration file takes precedence over this flag. |
| `--output-file` | `-f` | **Type:** Value<br><br>Name of the file where the analysis results are written. The file format depends on the extension you specify, such as .csv, .html, .xml, and so on.<br><br>If you don't specify this flag, the command outputs the results to only the terminal. Use this flag to print the results to a file; the format of the results depends on the extension you provide. For example, `--output-file results.csv` creates a comma-separated values file. You can specify one of these extensions:<br><br><ul><li>.csv</li><li>.html or .htm</li><li>.json</li><li>.sarif or .sarif.json</li><li>.xml</li></ul><br><br>To output the results to multiple files, specify this flag multiple times. For example: `--output-file results.json --output-file report.html` creates both a JSON results file and an HTML file.<br><br>If you specify a file within a folder, such as `--output-file ./out/results.json`, the folder must already exist, or you get an error. If the file already exists, it's overwritten without prompting. |
| `--rule-selector` | `-r` | **Type:** Value<br>**Default value:** `Recommended`<br><br>Selection of rules, based on engine name, severity level, rule name, tag, or a combination of criteria separated by colons.<br><br>Use the `--rule-selector` flag to select the list of rules to run based on specific criteria. For example, you can select by engine, such as the rules associated with the "retire-js" or "eslint" engine. Or select by the severity of the rules, such as high or moderate. You can also select rules using tag values or rule names. Every rule has a name, which is unique within the scope of an engine. Most rules have tags, although it's not required. An example of a tag is "Recommended".<br><br>You can further filter the list by combining different criteria using colons to represent logical AND, commas to represent logical OR, and parentheses to create groupings. For example, `--rule-selector "pmd:(Performance,Security):2"` runs rules associated only with the "pmd" engine that have the Security or Performance tags and a high severity (2). You may also specify the flag multiple times to OR multiple selectors together. For example, `--rule-selector Performance,Security` is equivalent to `--rule-selector Performance --rule-selector Security`. Note that if you use parentheses in your selector, the selector should be wrapped in double-quotes.<br><br>Run `sf code-analyzer rules --rule-selector all` to see the possible values for engine name, rule name, tags, and severity levels that you can use with this flag. |
| `--severity-threshold` | `-s` | **Type:** Value<br><br>Severity level of a found violation that must be met or exceeded to cause this command to fail with a non-zero exit code.<br><br>You can specify either a number (2) or its equivalent string ("High"). |
| `--target` | `-t` | **Type:** Value<br><br>Subset of files within your workspace to be targeted for analysis.<br><br>You can specify a target as a file, a folder, or a glob pattern.<br><br>If you specify this flag multiple times, then the full list of targeted files is the sum of the files and folders.<br><br>Each targeted file must live within the workspace that you specified with the `--workspace` flag.<br><br>If you don't specify the `--target` flag, then all the files within your workspace (specified by the `--workspace` flag) are targeted for analysis. |
| `--target-org` | `-o` | **Type:** Value<br><br>Target org username or alias for remote analysis engines.<br><br>Specify the username or alias of a Salesforce org when using engines that require remote connectivity, such as ApexGuru. The org must be authenticated with the Salesforce CLI. |
| `--view` | `-v` | **Type:** Value<br>**Valid Values:** `detail`, `table`<br><br>Format to display the command results in the terminal.<br><br>The format `table` is concise and shows minimal output, the format `detail` shows all available information.<br><br>If you specify neither `--view` nor `--output-file`, then the default table view is shown. If you specify `--output-file` but not `--view`, only summary information is shown. |
| `--workspace` | `-w` | **Type:** Value<br>**Default value:** `.`<br><br>Set of files that make up your workspace.<br><br>Typically, a workspace is a single project folder that contains all your files. But it can also consist of one or more folders, one or more files, and use glob patterns (wildcards). If you specify this flag multiple times, then your workspace is the sum of the files and folders.<br><br>Some engines often need your entire code base to perform an analysis, even if you want to target only a subset of the files within your workspace , such as with the `--target` flag. For example, the Salesforce Graph Engine might need to compile your entire project in order to properly build a graph so it can perform a data flow analysis on the paths that start in your targeted files.<br><br>If you don't specify the `--workspace` flag, then the current folder '.' is used as your workspace. |

## Examples for code-analyzer run

Analyze code using the default behavior: analyze all the files in the current folder (default workspace) using the Recommended rules; display the output in the terminal with the concise table view; and automatically apply rule or engine overrides if a `code-analyzer.yml` or `code-analyzer.yaml` file exists in the current folder:

```shell
sf code-analyzer run
```

The previous example is equivalent to this example:

```shell
sf code-analyzer run --rule-selector Recommended --workspace . --target . --view table --config-file ./code-analyzer.yml
```

Analyze the files using the recommended "eslint" rules and show details of the violations:

```shell
sf code-analyzer run --rule-selector eslint:Recommended --view detail
```

Analyze the files using all the "eslint" rules:

```shell
sf code-analyzer run --rule-selector eslint
```

The previous example is equivalent to this example:

```shell
sf code-analyzer run --rule-selector eslint:all
```

Analyze the files using all rules for all engines:

```shell
sf code-analyzer run --rule-selector all
```

Analyze the files using only rules in the "pmd" engine with a severity of high (2) or moderate (3), and the "Performance" tag.

```shell
sf code-analyzer run --rule-selector "pmd:(2,3):Performance"
```

Analyze files using the recommended "retire-js" rules; target all the files in the folder "./other-source" and only the Apex class files (extension .cls) in the folder "./force-app":

```shell
sf code-analyzer run --rule-selector retire-js:Recommended --target ./other-source --target ./force-app/**/*.cls
```

Specify a custom configuration file and output the results to the "results.csv" file in CSV format; the commands fails if it finds a violation that exceeds the moderate severity level (3):

```shell
sf code-analyzer run --config-file ./code-analyzer2.yml --output-file results.csv --severity-threshold 3
```

Analyze the files using all the "eslint" engine rules that have a moderate severity (3) and the recommended "retire-js" engine rules with any severity:

```shell
sf code-analyzer run --rule-selector eslint:3 --rule-selector retire-js:Recommended
```

Analyze the files using only the "getter-return" rule of the "eslint" engine and any rule named "no-inner-declarations" from any engine:

```shell
sf code-analyzer run --rule-selector eslint:getter-return --rule-selector no-inner-declarations
```

Analyze the files and ignore all inline suppression markers (code-analyzer-suppress/unsuppress) in the source code:

```shell
sf code-analyzer run --no-suppressions
```


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19277cc2c5035e128bdc390fbef7048d85ceb571cd310398e3c4536e028544d9
title: code-analyzer config
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/code-analyzer/cli_reference_code-analyzer_config.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_code-analyzer_config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 896a2c2fe8c5a1bfc661badddc321d10366369345ffb34a2928a7983d6a66fe8
products:
  - Salesforce Platform
---


# code-analyzer config

Output the current state of configuration for Code Analyzer.

## Description for code-analyzer config

Code Analyzer gives you the ability to configure settings that modify Code Analyzer's behavior, to override the tags and severity levels of rules, and to configure the engine specific settings. Use this command to see the current state of this configuration. You can also save this state to a YAML-formatted file that you can modify for your needs.

To apply a custom configuration with Code Analyzer, either keep your custom configuration settings in a `code-analyzer.yml` file located in the current folder from which you are executing commands, or specify the location of your custom configuration file to the Code Analyzer commands with the --config-file flag.

We're continually improving Salesforce Code Analyzer. Tell us what you think! Give feedback at https://sfdc.co/CodeAnalyzerFeedback.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--config-file` | `-c` | **Type:** Value<br><br>Path to the existing configuration file used to customize the engines and rules.<br><br>Use this flag to apply the customizations from a custom Code Analyzer configuration file to be displayed alongside the current Code Analyzer configuration state.<br><br>If you don't specify this flag, then the command looks for and applies a file named `code-analyzer.yml` or `code-analyzer.yaml` in your current folder. |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--include-unmodified-rules` | N/A | **Type:** Boolean<br><br>Include unmodified rules in the rule override settings.<br><br>The default behavior of the config command is to not include the unmodified rules with their default values in the rule override settings (for the rules selected via the `--rule-selector` flag). This default behavior prevents your configuration file from being unnecessarily large. If you want to include the unmodified rules, in addition to the modified rules, then specify this flag. |
| `--no-suppressions` | N/A | **Type:** Boolean<br><br>Exclude suppressions from the output configuration.<br><br>When specified, the 'suppressions' field is not included in the configuration state. Since the 'suppressions' field may contain file or folder paths specific to a specific path, use this flag to make it easy to share your configuration state to be used for a different workspace. |
| `--output-file` | `-f` | **Type:** Value<br><br>Output file to write the configuration state to. The file is written in YAML format.<br><br>If you specify a file within folder, such as `--output-file ./config/code-analyzer.yml`, the folder must already exist, or you get an error. If the file already exists, a prompt asks if you want to overwrite it.<br><br>If you don't specify this flag, the command outputs the configuration state to the terminal. |
| `--rule-selector` | `-r` | **Type:** Value<br>**Default value:** `all`<br><br>Selection of rules, based on engine name, severity level, rule name, tag, or a combination of criteria separated by colons and commas, and grouped by parentheses.<br><br>Use the `--rule-selector` flag to display only the configuration associated with the rules based on specific criteria. You can select by engine, such as the rules associated with the "retire-js" or "eslint" engine. Or select by the severity of the rules, such as high or moderate. You can also select rules using tag values or rule names.<br><br>You can further filter the list by combining different criteria using colons to represent logical AND, commas to represent logical OR, and parentheses to create groupings. For example, `--rule-selector "pmd:(Performance,Security):2"` reduces the output to only contain the configuration state associated with PMD rules that have the Performance or Security tag and a severity of 2. You may also specify the flag multiple times to OR multiple selectors together. For example, `--rule-selector Performance,Security` is equivalent to `--rule-selector Performance --rule-selector Security`. Note that if you use parentheses in your selector, the selector should be wrapped in double-quotes.<br><br>If you don't specify this flag, then the command uses the "all" rule selector.<br><br>Run `sf code-analyzer config --rule-selector Recommended` to display the configuration state associated with just the 'Recommended' rules, instead of all the rules. |
| `--target` | `-t` | **Type:** Value<br><br>Subset of files within your workspace that you want to target for analysis.<br><br>Use the `--target` flag to display the configuration state associated with the rules that apply to only a subset of targeted files within your workspace. You can specify a target as a file, a folder, or a glob pattern. If you specify this flag multiple times, then the full list of targeted files is the sum of the files and folders.<br><br>The command uses the type of the targeted files, such as JavaScript or Typescript, to determine which configuration state is applicable. For example, if you target only JavaScript files, then the command doesn't display the configuration state associated with TypeScript rules. The command uses a file's extension to determine what kind of file it is, such as ".ts" for TypeScript.<br><br>Each targeted file must live within the workspace specified by the `--workspace` flag.<br><br>If you specify `--workspace` but not `--target`, then all the files within your workspace are targeted. |
| `--workspace` | `-w` | **Type:** Value<br><br>Set of files that make up your workspace.<br><br>Use the `--workspace` flag to display only the configuration associated with the rules that apply to the files that make up your workspace. Typically, a workspace is a single project folder that contains all your files. But it can also consist of one or more folders, one or more files, and use glob patterns (wildcards). If you specify this flag multiple times, then your workspace is the sum of the files and folders.<br><br>This command uses the types of files in the workspace, such as JavaScript or Typescript, to determine the applicable configuration state. For example, if your workspace contains only JavaScript files, then the command doesn't display configuration state associated with TypeScript rules. The command uses a file's extension to determine what kind of file it is, such as ".ts" for TypeScript.<br><br>Some engines can be configured to add additional rules based on what it finds in your workspace. For example, if you set the engines.eslint.auto_discover_eslint_config value of your `code-analyzer.yml` file to true, then supplying your workspace allows the "eslint" engine to examine your files in order to find ESLint configuration files that could potentially add in additional rules.<br><br>If you specify `--target` but not `--workspace`, then the current folder '.' is used as your workspace. |

## Examples for code-analyzer config

Display the current state of the Code Analyzer configuration using the default behavior: display top level configuration, display the engine and rule override settings associated with all the rules; and automatically apply any existing custom configuration settings found in a `code-analyzer.yml` or `code-analyzer.yaml` file in the current folder:

```shell
sf code-analyzer config
```

This example is identical to the previous one, assuming that `./code-analyzer.yml` exists in your current folder.

```shell
sf code-analyzer config --config-file ./code-analyzer.yml --rule-selector all
```

Write the current state of configuration to the file `code-analyzer.yml`, including any configuration from an existing `code-analyzer.yml` file. The command preserves all values from the original config, but overwrites any comments:

```shell
sf code-analyzer config --config-file ./code-analyzer.yml --output-file code-analyzer.yml
```

Display the configuration state for just the recommended rules, instead of all the rules:

```shell
sf code-analyzer config --rule-selector Recommended
```

Display all the default rule values for the recommended rules, instead of only the rule values you've explicitly overriden in your `code-analyzer.yml` file. By default, only overriden rule values are displayed unless you specify the `--include-unmodified-rules` flag:

```shell
sf code-analyzer config --rule-selector Recommended --include-unmodified-rules
```

Display the configuration state associated with all the rules that are applicable to the files targeted within the folder `./src`:

```shell
sf code-analyzer config --target ./src
```

Display any relevant configuration settings associated with the rule name 'no-undef' from the 'eslint' engine:

```shell
sf code-analyzer config --rule-selector eslint:no-undef
```

Display any relevant configuration settings associated with PMD rules whose severity is 2 or 3:

```shell
sf code-analyzer config --rule-selector "pmd:(2,3)"
```

Load an existing configuration file called `existing-config.yml`, and then write the configuration to a new file called `new-config.yml`, the configuration state that is applicable to all rules that are relevant to the workspace located in the current folder:

```shell
sf code-analyzer config --config-file ./existing-config.yml --workspace . --output-file ./subfolder-config.yml
```


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7552d267879b8514f46b188459138dd5d42b5a766236e1f7111f229788eafd8e
title: Top-Level Customization Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/config-toplevel.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-toplevel.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 042e54ad02ec33d305f3c8d48917e97bc17b3b3bdd3b6690029d16a16c584546
products:
  - Salesforce Platform
---
# Top-Level Customization Reference

You can configure overall behavior of Code Analyzer, such as the location of the log folder and the root directory of the configuration options.

For configuration and reference information about specific engines, see:

- [CPD Engine Configuration Reference](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-cpd.md#cpd-configuration-reference)
- [ESLint Engine Configuration Reference](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-eslint.md#eslint-configuration-reference)
- [Flow Scanner Engine Configuration Reference](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-flow.md#flow-scanner-configuration-reference)
- [PMD Engine Configuration Reference](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-pmd.md#pmd-configuration-reference)
- [RetireJS Engine Configuration Reference](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-retire-js.md#retirejs-configuration-reference)
- [Regex Engine Configuration Reference](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-regex.md#regex-configuration-reference)
- [Salesforce Graph Engine Configuration Reference](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-sfge.md#salesforce-graph-engine-configuration-reference)

## Top-Level Configuration Reference

| Field | Type | Description |
| --- | --- | --- |
| `config_root` | string | The absolute folder path to which all other path values in this configuration may be relative to. If unspecified, or if specified as null, then the value is automatically chosen to be the parent folder of your Code Analyzer configuration file if it exists, or the current working directory otherwise. Default value is `null`. |
| `log_folder` | string | Folder where to store log files. May be an absolute path or a path relative to config_root. If unspecified, or if specified as null, then the value is automatically chosen to be your machine's default temporary directory. Default value is `null`. |
| `log_level` | number | Level at which to log messages to log files. Possible values are:   <ul><li>1 or 'Error' - Includes only error messages in the log.</li><li>2 or 'Warn' - Includes warning and error messages in the log.</li><li>3 or 'Info' - Includes informative, warning, and error messages in the log.</li><li>4 or 'Debug' - Includes debug, informative, warning, and error messages in the log.</li><li>5 or 'Fine' - Includes fine detail, debug, informative, warning, and error messages in the log.</li></ul> If unspecified, or if specified as null, then the 'Debug' log level will be used. Default value is `4`. |
| `rules` | object | Rule override settings of the format rules.{engine_name}.{rule_name}.{property_name} = {override_value} where:   <ul><li>{engine_name} is the name of the engine containing the rule that you want to override.</li><li>{rule_name} is the name of the rule that you want to override.</li><li>{property_name} can either be:</li><ul><li>'severity' - [Optional] The severity level value that you want to use to override the default severity level for the rule</li></ul><ul><ul><li>Possible values: 1 or 'Critical', 2 or 'High', 3 or 'Moderate', 4 or 'Low', 5 or 'Info'</li></ul></ul><ul><li>'tags'     - [Optional] The string array of tag values that you want to use to override the default tags for the rule</li></ul><ul><li>'disabled' - [Optional] Boolean value to disable the rule for all files. When set to true, the rule will not run during analysis</li></ul></ul>  Default value is `{}`.<br><pre>---- [Example usage]: ---------------------<br>rules:<br>  eslint:<br>    sort-vars:<br>      severity: "Info"<br>      tags: ["Recommended", "Suggestion"]<br>  regex:<br>    NoTrailingWhiteSpace:<br>      disabled: true<br>-------------------------------------------</pre> |
| `engines` | object | Engine specific custom configuration settings of the format engines.{engine_name}.{property_name} = {value} where:   <ul><li>{engine_name} is the name of the engine containing the setting that you want to override.</li><li>{property_name} is the name of a property that you would like to override.</li></ul> Each engine may have its own set of properties available to help customize that particular engine's behavior. Default value is `{}`. |
| `ignores` | object | Configuration for ignoring files during analysis.   <ul><li>files: An array of glob patterns specifying files to exclude from scanning.</li></ul>  Default value is `{"files": []}`.<br><pre>---- [Example usage]: ---------------------<br>ignores:<br>  files:<br>    - "**/node_modules/**"<br>    - "**/*.test.js"<br>-------------------------------------------</pre> |
| `suppressions` | object | Configuration for inline and bulk suppressions.   <ul><li>disable_suppressions: Boolean to disable processing of suppression markers.</li><li>{file_path}: Array of bulk suppression rules for specific files or folders.</li></ul>  Default value is `{"disable_suppressions": false}`.<br><pre>---- [Example usage]: ---------------------<br>suppressions:<br>  disable_suppressions: false<br>  "src/legacy.js":<br>    - rule_selector: "eslint:no-console"<br>      max_suppressed_violations: 5<br>-------------------------------------------</pre> |


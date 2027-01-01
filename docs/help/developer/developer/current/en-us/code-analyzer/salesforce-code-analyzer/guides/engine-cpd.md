---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c794740e3f0a5b8c6dc40fad8bead939755d2d6857dd83afff6edaaef4ecefa
title: CPD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/code-analyzer/salesforce-code-analyzer/guides/engine-cpd.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/engine-cpd.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0df4f60b0d64c29459ba25d420699742887e5d0ad762bc5f8a85ae8fb472c4da
products:
  - Salesforce Platform
---
# CPD

Use the Copy/Paste Detector (CPD) engine to identify blocks of duplication across files written in various languages.

When you run Code Analyzer in your project and specify this engine, any violations include the files in which the duplication was found, along with the location of the duplicate blocks. We recommend that you use the `--view detail` flag which makes it easier to review the output. For example:

```bash
sf code-analyzer run --rule-selector cpd --view detail
```

Check the `locations` section of the violation output for the files that contain the duplication. For example:

```bash
=== 1. DetectCopyPasteForXml
    severity:  5 (Info)
    engine:    cpd
    message:   Duplicate code detected for language 'xml'. Found 2 code locations containing the same block of code consisting of 236 tokens across 37 lines.
    locations:
        (main) force-app/main/default/flexipages/Broker_Record_Page.flexipage-meta.xml (1:1-37:18)
        force-app/main/default/flexipages/Property_Record_Page.flexipage-meta.xml (1:1-37:18)
    resource:  https://docs.pmd-code.org/latest/pmd_userdocs_cpd.html#refactoring-duplicates
```

## Available CPD Rules

Code Analyzer supports these languages associated with CPD: Apex, HTML, JavaScript, TypeScript, Visualforce, and XML.

Run this command to view detailed information about the CPD rules for all available languages:

```bash
sf code-analyzer rules --rule-selector cpd --view detail
```

For information on how to modify rule settings, such as their severity or tags, see [Customize Your Configuration](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.md). While the examples show modifying rules for the ESLint and Regex engines, you use the same process to modify CPD rules.

## CPD Configuration Reference

You can configure the CPD engine with the settings listed in this table. See [Customize the Configuration](https://developer.salesforce.com/docs/platform/salesforce-code-analyzer/guide/config-custom.md) for details on how to apply the settings.

| Field | Type | Description |
| --- | --- | --- |
| `disable_engine` | boolean | Whether to turn off the 'cpd' engine so that it is not included when running Code Analyzer commands. Default value is `false`. |
| `java_command` | string | Indicates the specific 'java' command associated with the JRE or JDK to use for the 'cpd' engine. May be provided as the name of a command that exists on the path, or an absolute file path location. If unspecified, or specified as null, then an attempt will be made to automatically discover a 'java' command from your environment. Default value is `null`. |
| `file_extensions` | object | Specifies the list of file extensions to associate to each rule language. The rule(s) associated with a given language will run against all the files in your workspace containing one of the specified file extensions. Each file extension can only be associated to one language. If a specific language is not specified, then a set of default file extensions for that language will be used. Default value is `{"apex": [".cls", ".trigger"], "html": [".html", ".htm", ".xhtml", ".xht", ".shtml", ".cmp"], "javascript": [".js", ".cjs", ".mjs"], "typescript": [".ts"], "visualforce": [".page", ".component"], "xml": [".xml"]}`. |
| `minimum_tokens` | object | Specifies the minimum tokens threshold for each rule language. The minimum tokens threshold is the number of tokens required to be in a duplicate block of code in order to be reported as a violation. The concept of a token may be defined differently per language, but in general it is a distinct basic element of source code. For example, this could be language specific keywords, identifiers, operators, literals, and more. See https://docs.pmd-code.org/latest/pmd_userdocs_cpd.html to learn more. If a value for a language is unspecified, then the default value of 100 will be used for that language. Default value is `{"apex": 100, "html": 100, "javascript": 100, "typescript": 100, "visualforce": 100, "xml": 100}`. |
| `skip_duplicate_files` | boolean | Indicates whether to ignore multiple copies of files of the same name and length. Default value is `false`. |


## See Also

- [Finding duplicated code with CPD](https://docs.pmd-code.org/latest/pmd_userdocs_cpd.html)

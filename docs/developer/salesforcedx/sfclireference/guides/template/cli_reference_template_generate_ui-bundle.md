---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48225ebeb61325aced9e067fa60dbf2eb3a9a529a2fc534d269d385496e27997
title: template generate ui-bundle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfclireference/guides/template/cli_reference_template_generate_ui-bundle.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_template_generate_ui-bundle.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6c304f9cd27d10367a93eccb1efa14c2709c661f798970d56d99137093c3a580
products:
  - Salesforce Platform
---


# template generate ui-bundle

Generate a UI bundle, which contains the code and metadata to build a UI experience that uses non-native Salesforce frameworks, such as React, Angular, or Vue.

## Description for template generate ui-bundle

Salesforce provides native UI frameworks, such as Lighting Web Components (LWC), to build applications that run on the Salesforce Platform. But you can also use non-native JavaScript- or TypeScript-based UI frameworks, such as React, to build a UI experience for the Salesforce Platform and that you can launch from the App Launcher.

These non-native UI experiences are defined by the "UIBundle" metadata type in your DX project. Use this command to generate the required DX project structure and files. For example, when you run this command and specify the name MyUiBundle, then the files are generated into a "uiBundles/MyUiBundle" directory. Use the `--output-dir` flag to specify a different directory.

Use the `--template` flag for generating the files to get started with a specific UI framework, such as React, Angular, or Vue. Check out the README.md file in the generated "uiBundles/&lt;bundlename&gt;" directory for more information about the template.

## Flags

| Flag Name (Long) | Flag Name (Short) | Description |
|------------------|-------------------|-------------|
| `--api-version` | N/A | **Type:** Value<br><br>Override the api version used for api requests made by this command |
| `--flags-dir` | N/A | **Type:** Value<br><br>Import flag values from a directory. |
| `--json` | N/A | **Type:** Boolean<br><br>Format output as json. |
| `--label` | `-l` | **Type:** Value<br><br>Master label for the UI bundle.<br><br>If not specified, the label is derived from the name. |
| `--name` | `-n` | **Type:** Value<br>**Required**<br><br>API name of the generated UI bundle.<br><br>This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. |
| `--output-dir` | `-d` | **Type:** Value<br><br>Directory into which the files are created.<br><br>The location can be an absolute path or relative to the current working directory.<br><br>If not specified, the command reads your sfdx-project.json and defaults to "uiBundles" directory within your default package directory. When running outside a Salesforce DX project, defaults to the current directory.<br><br>**Important:** This command automatically ensures the output directory ends with "uiBundles". If your specified path doesn't end with "uiBundles", it's automatically appended. The UI bundle is created at "&lt;output-dir&gt;/&lt;name&gt;".<br><br>**Examples:**<br><br><ul><li>`--output-dir force-app/main/default` → Creates a UI bundle at "force-app/main/default/uiBundles/MyUiBundle/"</li><li>`--output-dir force-app/main/default/uiBundles` → Creates a UI bundle at "force-app/main/default/uiBundles/MyUiBundle/" (no change)</li></ul> |
| `--template` | `-t` | **Type:** Value<br>**Valid Values:** `default`, `reactbasic`, `angularbasic`, `vuebasic`<br>**Default value:** `default`<br><br>Template to use when creating the files for a specific UI framework.<br><br>Supplied parameter values or default values are filled into a copy of the template. |

## Examples for template generate ui-bundle

Generate a UI bundle called MyUiBundle in the current directory:

```shell
sf template generate ui-bundle --name MyUiBundle
```

Generate a React-based UI bundle:

```shell
sf template generate ui-bundle --name MyReactApp --template reactbasic
```

Generate an Angular-based UI bundle:

```shell
sf template generate ui-bundle --name MyAngularApp --template angularbasic
```

Generate a Vue-based UI bundle:

```shell
sf template generate ui-bundle --name MyVueApp --template vuebasic
```

Generate the React-based UI bundle in the "force-app/main/default/uiBundles" directory:

```shell
sf template generate ui-bundle --name MyUiBundle --template reactbasic --output-dir force-app/main/default/uiBundles
```


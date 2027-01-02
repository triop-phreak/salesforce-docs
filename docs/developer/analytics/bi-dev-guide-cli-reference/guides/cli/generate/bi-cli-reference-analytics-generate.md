---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc777b7ec18b5eacafb01ed18d0ce1de6e7fcf82e628649299cc5625c65794cc
title: generate Commands (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-cli-reference/guides/cli/generate/bi-cli-reference-analytics-generate.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference-analytics-generate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69917808b6cfa01276a304eeadcaf46bf76fb136c8b433ae0b1aab4465f5c4c2
products:
  - CRM Analytics
---



# generate Commands (Deprecated)

Generate simple Analytics assets.

-   **[analytics:generate:template (Deprecated)](#analyticsgeneratetemplate-deprecated)**  


    Generate a simple app template.


## analytics\:generate\:template (Deprecated)

Generate a simple app template.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:generate\:template

Generate the metadata files for a simple Analytics template file called _myTemplate_ in the _force-app/main/default/waveTemplates_ directory:

```nolang
sfdx analytics:generate:template --name myTemplate --output-dir force-app/main/default/waveTemplates
```

### Command Syntax

- `sfdx analytics:generate:template`

    - : [`--json`]

      [`--apiversion` APIVERSION]

      [`-d` DIRECTORY]

      [`-n` NAME]

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--api-version` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-d` | `--output-dir` DIRECTORY

    - : Optional

      The location can be an absolute path or relative to the current working director. The default is the current directory

      Type: filepath

- `-n` | `--name` NAME

    - : Required

      The name to give to the generated Analytics template.

      Type: string

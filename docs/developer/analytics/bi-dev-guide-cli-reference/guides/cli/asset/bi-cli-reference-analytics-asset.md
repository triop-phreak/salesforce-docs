---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f07e430c7f6b2219630b8aa32a0b51b1110d9b39d8bdd324768ef810b94bdaa
title: asset Commands (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-cli-reference/guides/cli/asset/bi-cli-reference-analytics-asset.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference-analytics-asset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 315da684306064938254a1c1664da3b40661a2a022b41748e323200cfab4a5fd
products:
  - CRM Analytics
---



# asset Commands (Deprecated)

Manage Analytics asset publishing.

-   **[analytics:asset:publisher:create (Deprecated)](#analyticsassetpublishercreate-deprecated)**  


    Create a publisher record for the Analytics asset.

-   **[analytics:asset:publisher:delete (Deprecated)](#analyticsassetpublisherdelete-deprecated)**  


    Delete an Analytics asset publisher.

-   **[analytics:asset:publisher:deleteall(Deprecated)](#analyticsassetpublisherdeletealldeprecated)**  


    Deletes Analytics asset publishers.

-   **[analytics:asset:publisher:list (Deprecated)](#analyticsassetpublisherlist-deprecated)**  


    Lists Analytics asset publishers.


## analytics\:asset\:publisher\:create (Deprecated)

Create a publisher record for the Analytics asset.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:asset\:publisher\:create

```nolang
sfdx analytics:asset:publisher:create -i assetId
```

### Command Syntax

- `sfdx analytics:asset:publisher:create`

    - : [`--json`]

      [`--loglevel` LOGLEVEL]

      [`-u` TARGETUSERNAME]

      [`--apiversion` APIVERSION]

      `-i` ASSETID

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--loglevel` LOGLEVEL

    - : Optional

      The logging level for this command invocation. Logs are stored in $HOME/.sfdx/sfdx.log.

      Type: enum

      Permissible values are: trace, debug, info, warn, error, fatal, TRACE, DEBUG, INFO, WARN, ERROR, FATAL

      Default value: warn

- `-u` | `--targetusername` TARGETUSERNAME

    - : Optional

      A username or alias for the target org. Overrides the default target org.

      Type: string

- `--apiversion` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-i` | `--assetid` ASSETID

    - : Required

      Asset ID under development.

      Type: id

## analytics\:asset\:publisher\:delete (Deprecated)

Delete an Analytics asset publisher.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:asset\:publisher\:delete

```nolang
sfdx analytics:asset:publisher:delete -a assetId -i assetPublisherId
```

### Command Syntax

- `sfdx analytics:asset:publisher:delete`

    - : [`--json`]

      [`--loglevel` LOGLEVEL]

      [`-u` TARGETUSERNAME]

      [`--apiversion` APIVERSION]

      `-i` ID

      `-a` ASSETID

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--loglevel` LOGLEVEL

    - : Optional

      The logging level for this command invocation. Logs are stored in $HOME/.sfdx/sfdx.log.

      Type: enum

      Permissible values are: trace, debug, info, warn, error, fatal, TRACE, DEBUG, INFO, WARN, ERROR, FATAL

      Default value: warn

- `-u` | `--targetusername` TARGETUSERNAME

    - : Optional

      A username or alias for the target org. Overrides the default target org.

      Type: string

- `--apiversion` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-i` | `--id` ID

    - : Required

      Asset Publisher ID under development.

      Type: id

- `-a` | `--assetid` ASSETID

    - : Required

      Asset ID under development.

      Type: id

## analytics\:asset\:publisher\:deleteall(Deprecated)

Deletes Analytics asset publishers.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:asset\:publisher\:deleteall

```nolang
sfdx analytics:asset:publisher:deleteall -i assetId
```

### Command Syntax

- `sfdx analytics:asset:publisher:deleteall`

    - : [`--json`]

      [`--loglevel` LOGLEVEL]

      [`-u` TARGETUSERNAME]

      [`--apiversion` APIVERSION]

      `-i` ASSETID

      [`-p`]

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--loglevel` LOGLEVEL

    - : Optional

      The logging level for this command invocation. Logs are stored in $HOME/.sfdx/sfdx.log.

      Type: enum

      Permissible values are: trace, debug, info, warn, error, fatal, TRACE, DEBUG, INFO, WARN, ERROR, FATAL

      Default value: warn

- `-u` | `--targetusername` TARGETUSERNAME

    - : Optional

      A username or alias for the target org. Overrides the default target org.

      Type: string

- `--apiversion` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-i` | `--assetid` ASSETID

    - : Required

      Asset ID under development.

      Type: id

- `-p` | `--noprompt`

    - : Optional

      Do not prompt to confirm delete.

      Type: boolean

## analytics\:asset\:publisher\:list (Deprecated)

Lists Analytics asset publishers.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:asset\:publisher\:list

```nolang
sfdx analytics:asset:publisher:list -i assetId
```

### Command Syntax

- `sfdx analytics:asset:publisher:list`

    - : [`--json`]

      [`--loglevel` LOGLEVEL]

      [`-u` TARGETUSERNAME]

      [`--apiversion` APIVERSION]

      `-i` ASSETID

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--loglevel` LOGLEVEL

    - : Optional

      The logging level for this command invocation. Logs are stored in $HOME/.sfdx/sfdx.log.

      Type: enum

      Permissible values are: trace, debug, info, warn, error, fatal, TRACE, DEBUG, INFO, WARN, ERROR, FATAL

      Default value: warn

- `-u` | `--targetusername` TARGETUSERNAME

    - : Optional

      A username or alias for the target org. Overrides the default target org.

      Type: string

- `--apiversion` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-i` | `--assetid` ASSETID

    - : Required

      Asset ID under development.

      Type: id

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf2fa77599713e61545e959a90dc32889930b028fc1a6a3d99a9dba76a850e8f
title: autoinstall Commands (Deprecated)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-cli-reference/guides/cli/autoinstall/bi-cli-reference-analytics-autoinstall.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference-analytics-autoinstall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c92642c3e86ab029a42eb440af5080c918d00794ecff5d01acf61af52ce486e
products:
  - CRM Analytics
---



# autoinstall Commands (Deprecated)

Manage Analytics auto-install requests.

-   **[analytics:autoinstall:app:cancel (Deprecated)](#analyticsautoinstallappcancel-deprecated)**  


    Cancels an auto-install request for an Analytics app.

-   **[analytics:autoinstall:app:create (Deprecated)](#analyticsautoinstallappcreate-deprecated)**  


    Creates auto-install request to create an Analytics app.

-   **[analytics:autoinstall:app:delete (Deprecated)](#analyticsautoinstallappdelete-deprecated)**  


    Creates auto-install request to delete an Analytics app.

-   **[analytics:autoinstall:app:update (Deprecated)](#analyticsautoinstallappupdate-deprecated)**  


    Creates auto-install request to update an Analytics app.

-   **[analytics:autoinstall:display (Deprecated)](#analyticsautoinstalldisplay-deprecated)**  


    Displays an Analytics auto-install request details.

-   **[analytics:autoinstall:list (Deprecated)](#analyticsautoinstalllist-deprecated)**  


    Lists Analytics auto-install requests in the specified target org.


## analytics\:autoinstall\:app\:cancel (Deprecated)

Cancels an auto-install request for an Analytics app.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:autoinstall\:app\:cancel

```nolang
sfdx analytics:autoinstall:app:cancel -i id
```

### Command Syntax

- `sfdx analytics:autoinstall:app:cancel`

    - : [`--json`]

      [`--loglevel` LOGLEVEL]

      [`-u` TARGETUSERNAME]

      [`--apiversion` APIVERSION]

      `-i` AUTOINSTALLID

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

- `-i` | `--autoinstallid` AUTOINSTALLID

    - : Required

      ID of the auto-install request to cancel.

      Type: id

## analytics\:autoinstall\:app\:create (Deprecated)

Creates auto-install request to create an Analytics app.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:autoinstall\:app\:create

```nolang
sfdx analytics:autoinstall:app:create -t templateid
```

```nolang
sfdx analytics:autoinstall:app:create -n templatename
```

### Command Syntax

- `sfdx analytics:autoinstall:app:create`

    - : [`--json`]

      [`--loglevel` LOGLEVEL]

      [`-u` TARGETUSERNAME]

      [`--apiversion` APIVERSION]

      [`-t` TEMPLATEID]

      [`-n` TEMPLATENAME]

      [`-a`]

      [`-w` WAIT]

      [`-p` POLLINTERVAL]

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

- `-t` | `--templateid` TEMPLATEID

    - : Optional

      The ID of the Analytics template.

      Type: id

- `-n` | `--templatename` TEMPLATENAME

    - : Optional

      The API name of the Analytics template.

      Type: string

- `-a` | `--async`

    - : Optional

      Create app asynchronously.

      Type: boolean

- `-w` | `--wait` WAIT

    - : Optional

      Wait time in minutes for auto-install request to finish (default 10).

      Type: number

      Default value: 10

- `-p` | `--pollinterval` POLLINTERVAL

    - : Optional

      Polling interval in milliseconds for checking auto-install request status (default 5000).

      Type: number

      Default value: 5000

## analytics\:autoinstall\:app\:delete (Deprecated)

Creates auto-install request to delete an Analytics app.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:autoinstall\:app\:delete

```nolang
sfdx analytics:autoinstall:app:delete -f folderid
```

### Command Syntax

- `sfdx analytics:autoinstall:app:delete`

    - : [`--json`]

      [`--loglevel` LOGLEVEL]

      [`-u` TARGETUSERNAME]

      [`--apiversion` APIVERSION]

      `-f` FOLDERID

      [`-a`]

      [`-w` WAIT]

      [`-p` POLLINTERVAL]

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

- `-f` | `--folderid` FOLDERID

    - : Required

      ID of the folder that contains the app data.

      Type: id

- `-a` | `--async`

    - : Optional

      Delete app asynchronously.

      Type: boolean

- `-w` | `--wait` WAIT

    - : Optional

      Wait time in minutes for auto-install request to finish (default 10).

      Type: number

      Default value: 10

- `-p` | `--pollinterval` POLLINTERVAL

    - : Optional

      Polling interval in milliseconds for checking auto-install request status (default 5000).

      Type: number

      Default value: 5000

## analytics\:autoinstall\:app\:update (Deprecated)

Creates auto-install request to update an Analytics app.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:autoinstall\:app\:update

```nolang
sfdx analytics:autoinstall:app:update -t templateid -f folderid
```

```nolang
sfdx analytics:autoinstall:app:update -n templatename -f folderid
```

### Command Syntax

- `sfdx analytics:autoinstall:app:update`

    - : [`--json`]

      [`--loglevel` LOGLEVEL]

      [`-u` TARGETUSERNAME]

      [`--apiversion` APIVERSION]

      [`-t` TEMPLATEID]

      [`-n` TEMPLATENAME]

      `-f` FOLDERID

      [`-a`]

      [`-w` WAIT]

      [`-p` POLLINTERVAL]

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

- `-t` | `--templateid` TEMPLATEID

    - : Optional

      The ID of the Analytics template.

      Type: id

- `-n` | `--templatename` TEMPLATENAME

    - : Optional

      The API name of the Analytics template.

      Type: string

- `-f` | `--folderid` FOLDERID

    - : Required

      ID of the folder that contains the app data.

      Type: id

- `-a` | `--async`

    - : Optional

      Update app asynchronously.

      Type: boolean

- `-w` | `--wait` WAIT

    - : Optional

      Wait time in minutes for auto-install request to finish (default 10).

      Type: number

      Default value: 10

- `-p` | `--pollinterval` POLLINTERVAL

    - : Optional

      Polling interval in milliseconds for checking auto-install request status (default 5000).

      Type: number

      Default value: 5000

## analytics\:autoinstall\:display (Deprecated)

Displays an Analytics auto-install request details.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:autoinstall\:display

```nolang
sfdx analytics:autoinstall:display -i id
```

### Command Syntax

- `sfdx analytics:autoinstall:display`

    - : [`--json`]

      [`--loglevel` LOGLEVEL]

      [`-u` TARGETUSERNAME]

      [`--apiversion` APIVERSION]

      `-i` AUTOINSTALLID

      [`-a`]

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

- `-i` | `--autoinstallid` AUTOINSTALLID

    - : Required

      ID of the auto-install request.

      Type: id

- `-a` | `--applog`

    - : Optional

      Specify to include app creation log details.

      Type: boolean

## analytics\:autoinstall\:list (Deprecated)

Lists Analytics auto-install requests in the specified target org.

**warning:** As of April 20, 2023, we no longer maintain this section of the command reference. Refer to the [reference information about the `sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm) instead, which we update regularly. We keep this reference information about the `sfdx`-style commands as-is for historical reference only.

The `sfdx`-style commands continue to work the same as before, and any scripts that use the commands won’t break. However, we recommend that you start using the equivalent [`sf`-style commands](https://developer.salesforce.com/docs/atlas.en-us.bi_dev_guide_cli_reference.meta/bi_dev_guide_cli_reference/bi_cli_reference_analytics_unified.htm).

The reference page for each `sfdx` command has been updated with information about its equivalent `sf` command. The page also shows how the flag names have changed between the `sfdx` and `sf` commands. Use this information to migrate your scripts.

For background information about this change, read [this blog post](https://developer.salesforce.com/blogs/2022/12/big-improvements-coming-to-the-salesforce-cli), which describes how we've updated many of the existing `sfdx` commands to use the improvements we made in `sf` commands. To view all the changes, read the CLI release notes starting with version 7.183.1 on [January 12, 2023](https://github.com/forcedotcom/cli/blob/main/releasenotes/sfdx/README.md#71831-jan-12-2023).


### Examples for analytics\:autoinstall\:list

```nolang
sfdx analytics:autoinstall:list
```

### Command Syntax

- `sfdx analytics:autoinstall:list`

    - : [`--json`]

      [`--loglevel` LOGLEVEL]

      [`-u` TARGETUSERNAME]

      [`--apiversion` APIVERSION]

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

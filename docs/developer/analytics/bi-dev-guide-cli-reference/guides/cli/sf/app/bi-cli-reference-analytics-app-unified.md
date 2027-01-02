---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 40c88f21cb2b6f51d0023df29f0a895d9cc543703592186f565e80e51b8cff52
title: app Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-cli-reference/guides/cli/sf/app/bi-cli-reference-analytics-app-unified.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference-analytics-app-unified.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56398728519d9f4e9d9d454108d68df1fae2f0276f944b605bca282a68d62bd4
products:
  - CRM Analytics
---

# app Commands

Create and manage Analytics apps.

-   **[analytics app create](#analytics-app-create)**  


    Creates an Analytics app.

-   **[analytics app decouple](#analytics-app-decouple)**  


    Decouples an Analytics app from an Analytics template.

-   **[analytics app delete](#analytics-app-delete)**  


    Delete Analytics apps.

-   **[analytics app display](#analytics-app-display)**  


    Displays an Analytics app's details.

-   **[analytics app list](#analytics-app-list)**  


    Lists Analytics apps in the specified folder or target org.

-   **[analytics app update](#analytics-app-update)**  


    Updates an Analytics app from a template.


## analytics app create

Creates an Analytics app.

### Examples for analytics app create

```nolang
sf analytics app create -t templateid -n appname
```

```nolang
sf analytics app create -m templatename
```

```nolang
sf analytics app create -f path_to_json_file
```

### Command Syntax

- `sf analytics app create`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      [`-f` DEFINITIONFILE]

      [`-t` TEMPLATEID]

      [`-m` TEMPLATENAME]

      [`-n` APPNAME]

      [`-a`]

      [`-v`]

      [`-w` WAIT]

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--api-version` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-o` TARGETORG

    - : Required

      Username or alias of the target org. Not required if the target-org configuration variable is set.

      Type: string

- `-f` | `--definitionfile` DEFINITIONFILE

    - : Optional

      Analytics template definition file; required unless a --templateid value is specified.

      Type: filepath

- `-t` | `--templateid` TEMPLATEID

    - : Optional

      Template ID; required unless a --definitionfile value is specified.

      Type: string

- `-m` | `--templatename` TEMPLATENAME

    - : Optional

      The name of the Analytics template.

      Type: string

- `-n` | `--appname` APPNAME

    - : Optional

      The name of the created app.

      Type: string

- `-a` | `--async`

    - : Optional

      Create app asynchronously.

      Type: boolean

- `-v` | `--allevents`

    - : Optional

      Verbose display of all app create events.

      Type: boolean

- `-w` | `--wait` WAIT

    - : Optional

      Wait time in minutes for streaming app creation events (default 10).

      Type: number

      Default value: 10

## analytics app decouple

Decouples an Analytics app from an Analytics template.

### Examples for analytics app decouple

```nolang
sf analytics app decouple -f folderId -t templateId
```

### Command Syntax

- `sf analytics app decouple`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      `-f` FOLDERID

      `-t` TEMPLATEID

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--api-version` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-o` TARGETORG

    - : Required

      Username or alias of the target org. Not required if the target-org configuration variable is set.

      Type: string

- `-f` | `--folderid` FOLDERID

    - : Required

      ID of the folder that contains the app data.

      Type: id

- `-t` | `--templateid` TEMPLATEID

    - : Required

      Template ID.

      Type: id

## analytics app delete

Delete Analytics apps.

### Examples for analytics app delete

```nolang
sf analytics app delete -f folderid
```

### Command Syntax

- `sf analytics app delete`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      `-f` FOLDERID

      [`-p`]

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--api-version` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-o` TARGETORG

    - : Required

      Username or alias of the target org. Not required if the target-org configuration variable is set.

      Type: string

- `-f` | `--folderid` FOLDERID

    - : Required

      ID of the folder that contains the app data.

      Type: id

- `-p` | `--noprompt`

    - : Optional

      Do not prompt to confirm delete.

      Type: boolean

## analytics app display

Displays an Analytics app's details.

### Examples for analytics app display

```nolang
sf analytics app display -f folderId -a
```

### Command Syntax

- `sf analytics app display`

    - : [`--json`]

      [`--apiversion` APIVERSION]

      `-o` TARGETORG

      `-f` FOLDERID

      [`-a`]

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--api-version` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-o` TARGETORG

    - : Required

      Username or alias of the target org. Not required if the target-org configuration variable is set.

      Type: string

- `-f` | `--folderid` FOLDERID

    - : Required

      ID of the folder that contains the app data.

      Type: id

- `-a` | `--applog`

    - : Optional

      Specify to include app creation log details.

      Type: boolean

## analytics app list

Lists Analytics apps in the specified folder or target org.

### Examples for analytics app list

```nolang
sf analytics app list
```

### Command Syntax

- `sf analytics app list`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      [`-f` FOLDERID]

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--api-version` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-o` TARGETORG

    - : Required

      Username or alias of the target org. Not required if the target-org configuration variable is set.

      Type: string

- `-f` | `--folderid` FOLDERID

    - : Optional

      ID of the folder that contains the app data.

      Type: string

## analytics app update

Updates an Analytics app from a template.

### Examples for analytics app update

```nolang
sf analytics app update -f folderId -t templateId
```

### Command Syntax

- `sf analytics app update`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      `-t` TEMPLATEID

      `-f` FOLDERID

      [`-a`]

      [`-v`]

      [`-w` WAIT]

### Parameters

- `--json`

    - : Optional

      Format output as JSON.

      Type: boolean

- `--api-version` APIVERSION

    - : Optional

      Override the API version used for API requests made by this command.

      Type: string

- `-o` TARGETORG

    - : Required

      Username or alias of the target org. Not required if the target-org configuration variable is set.

      Type: string

- `-t` | `--templateid` TEMPLATEID

    - : Required

      The ID of the Analytics template.

      Type: string

- `-f` | `--folderid` FOLDERID

    - : Required

      ID of the folder that contains the app data.

      Type: id

- `-a` | `--async`

    - : Optional

      Update app asynchronously.

      Type: boolean

- `-v` | `--allevents`

    - : Optional

      Verbose display of all app update events.

      Type: boolean

- `-w` | `--wait` WAIT

    - : Optional

      Wait time in minutes for streaming app update events (default 10).

      Type: number

      Default value: 10


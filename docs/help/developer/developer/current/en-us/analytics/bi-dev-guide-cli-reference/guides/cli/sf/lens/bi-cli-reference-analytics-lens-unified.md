---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56aa435eb2faf862ea0f749d57d3b290552bdece95e63b3261b45109e3c7aa3c
title: lens Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-cli-reference/guides/cli/sf/lens/bi-cli-reference-analytics-lens-unified.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference-analytics-lens-unified.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8ccbb43ac1e90e9f2a278d7bd5b1ad290445943d4ad898229063e69455ca175
products:
  - CRM Analytics
---

# lens Commands

Manage Analytics lenses.

- **[analytics lens history list](#analytics-lens-history-list)**


    Lists history records for Analytics lenses in the specified target org.

- **[analytics lens history revert](#analytics-lens-history-revert)**


    Revert to a specified history record.

- **[analytics lens list](#analytics-lens-list)**


    Lists Analytics lenses in the specified target org.

## analytics lens history list

Lists history records for Analytics lenses in the specified target org.

### Examples for analytics lens history list

```nolang
sf analytics lens history list --lensid <lensid>
```

### Command Syntax

- `sf analytics lens history list`

  - : [`--json`]

    [`--api-version` APIVERSION]

    `-o` TARGETORG

    `-i` LENSID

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

- `-i` | `--lensid` LENSID

  - : Required

    The ID of the lens to show history records.

    Type: id

## analytics lens history revert

Revert to a specified history record.

### Examples for analytics lens history revert

```nolang
sf analytics dashboard history revert -i <dashboardid> -y <historyid> -l <historyLabel>
```

### Command Syntax

- `sf analytics lens history revert`

  - : [`--json`]

    [`--api-version` APIVERSION]

    `-o` TARGETORG

    `-i` LENSID

    `-y` HISTORYID

    [`-l` LABEL]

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

- `-i` | `--lensid` LENSID

  - : Required

    The ID of the dashboard to show history records.

    Type: id

- `-y` | `--historyid` HISTORYID

  - : Required

    The ID of the dashboard history records.

    Type: id

- `-l` | `--label` LABEL

  - : Optional

    Label for new reverted history record.

    Type: string

## analytics lens list

Lists Analytics lenses in the specified target org.

### Examples for analytics lens list

```nolang
sf analytics lens list
```

### Command Syntax

- `sf analytics lens list`

  - : [`--json`]

    [`--api-version` APIVERSION]

    `-o` TARGETORG

### Parameters

- `--json`

  - Optional
  - Format output as JSON.
  - Type: boolean

- `--loglevel` LOGLEVEL

- `--api-version` APIVERSION

  - Optional
  - Override the API version used for API requests made by this command.
  - Type: string

- `-o` TARGETORG
  - Required
  - Username or alias of the target org. Not required if the target-org configuration variable is set.
  - Type: string

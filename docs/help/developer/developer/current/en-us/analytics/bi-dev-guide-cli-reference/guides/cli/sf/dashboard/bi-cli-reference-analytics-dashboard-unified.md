---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 345997e09eb2e34281d419a6fc91d20a28dc98b952c84fc81b644feeabf57bf6
title: dashboard Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-cli-reference/guides/cli/sf/dashboard/bi-cli-reference-analytics-dashboard-unified.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference-analytics-dashboard-unified.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e27b94d4f6627d5396a452482a031cd9c5ac0bd3782b07cd9b92a82f35d3eba7
products:
  - CRM Analytics
---

# dashboard Commands

Manage Analytics dashboards.

-   **[analytics dashboard history list](#analytics-dashboard-history-list)**  


    Lists history records for Analytics dashboards in the specified target org.

-   **[analytics dashboard history revert](#analytics-dashboard-history-revert)**  


    Revert to a specified history record.

-   **[analytics dashboard list](#analytics-dashboard-list)**  


    Lists Analytics dashboards in the specified target org.

-   **[analytics dashboard update](#analytics-dashboard-update)**  


    Updates an Analytics dashboard.


## analytics dashboard history list

Lists history records for Analytics dashboards in the specified target org.

### Examples for analytics dashboard history list

```nolang
sf analytics dashboard history list --dashboardid <dashboardid>
```

### Command Syntax

- `sf analytics dashboard history list`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      `-i` DASHBOARDID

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

- `-i` | `--dashboardid` DASHBOARDID

    - : Required

      The ID of the dashboard to show history records.

      Type: id

## analytics dashboard history revert

Revert to a specified history record.

### Examples for analytics dashboard history revert

```nolang
sf analytics dashboard history revert -i <dashboardid> -y <historyid> -l <historyLabel> 
```

### Command Syntax

- `sf analytics dashboard history revert`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      `-i` DASHBOARDID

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

- `-i` | `--dashboardid` DASHBOARDID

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

## analytics dashboard list

Lists Analytics dashboards in the specified target org.

### Examples for analytics dashboard list

```nolang
sf analytics dashboard list
```

### Command Syntax

- `sf analytics dashboard list`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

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

## analytics dashboard update

Updates an Analytics dashboard.

### Examples for analytics dashboard update

```nolang
sf analytics dashboard update -i dashboardId -y currentHistoryId
```

```nolang
sf analytics dashboard update -i dashboardId -r
```

### Command Syntax

- `sf analytics dashboard update`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      `-i` DASHBOARDID

      [`-y` CURRENTHISTORYID]

      [`-r`]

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

- `-i` | `--dashboardid` DASHBOARDID

    - : Required

      Dashboard ID.

      Type: id

- `-y` | `--currenthistoryid` CURRENTHISTORYID

    - : Optional

      Current History ID to display.

      Type: id

- `-r` | `--removecurrenthistory`REMOVECURRENTHISTORY

    - : Optional

      Remove Current History ID from dashboard.

      Type: boolean


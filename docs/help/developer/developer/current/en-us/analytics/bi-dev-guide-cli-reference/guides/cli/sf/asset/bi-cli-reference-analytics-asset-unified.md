---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f5a2000692ae295e8fc55cf25a260710155240b3fd72427057a3db8ae71c619
title: asset Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-cli-reference/guides/cli/sf/asset/bi-cli-reference-analytics-asset-unified.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference-analytics-asset-unified.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a8229dfa455836a7f09a7b7110f657c7d7f55081d8fff9925f7e6fe6ba6b51c
products:
  - CRM Analytics
---

# asset Commands

Manage Analytics asset publishing.

-   **[analytics asset publisher create](#analytics-asset-publisher-create)**  


    Create a publisher record for the Analytics asset.

-   **[analytics asset publisher delete](#analytics-asset-publisher-delete)**  


    Delete an Analytics asset publisher.

-   **[analytics asset publisher deleteall](#analytics-asset-publisher-deleteall)**  


    Deletes Analytics asset publishers.

-   **[analytics asset publisher list](#analytics-asset-publisher-list)**  


    Lists Analytics asset publishers.


## analytics asset publisher create

Create a publisher record for the Analytics asset.

### Examples for analytics asset publisher create

```nolang
sf analytics asset publisher create -i assetId
```

### Command Syntax

- `sf analytics asset publisher create`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      `-i` ASSETID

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

- `-i` | `--assetid` ASSETID

    - : Required

      Asset ID under development.

      Type: id

## analytics asset publisher delete

Delete an Analytics asset publisher.

### Examples for analytics asset publisher delete

```nolang
sf analytics asset publisher delete -a assetId -i assetPublisherId
```

### Command Syntax

- `sf analytics asset publisher delete`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      `-i` ID

      `-a` ASSETID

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

- `-i` | `--id` ID

    - : Required

      Asset Publisher ID under development.

      Type: id

- `-a` | `--assetid` ASSETID

    - : Required

      Asset ID under development.

      Type: id

## analytics asset publisher deleteall

Deletes Analytics asset publishers.

### Examples for analytics asset publisher deleteall

```nolang
sf analytics asset publisher deleteall -i assetId
```

### Command Syntax

- `sf analytics asset publisher deleteall`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      `-i` ASSETID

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

- `-i` | `--assetid` ASSETID

    - : Required

      Asset ID under development.

      Type: id

- `-p` | `--noprompt`

    - : Optional

      Do not prompt to confirm delete.

      Type: boolean

## analytics asset publisher list

Lists Analytics asset publishers.

### Examples for analytics asset publisher list

```nolang
sf analytics asset publisher list -i assetId
```

### Command Syntax

- `sf analytics asset publisher list`

    - : [`--json`]

      [`--apiversion` APIVERSION]

      [`-o`]

      `-i` ASSETID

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

- `-i` | `--assetid` ASSETID

    - : Required

      Asset ID under development.

      Type: id


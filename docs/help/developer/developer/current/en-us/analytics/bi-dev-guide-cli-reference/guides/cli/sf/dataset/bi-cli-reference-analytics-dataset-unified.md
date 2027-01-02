---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b359231935bb2388ac2130672da1c1dbe6153cfba859c71d00c8afd587d03301
title: dataset Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-cli-reference/guides/cli/sf/dataset/bi-cli-reference-analytics-dataset-unified.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference-analytics-dataset-unified.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a89bb4eba3af8a2fc52d03c91611f3413f6664a9275fa2cf097b3d46d4757c9
products:
  - CRM Analytics
---

# dataset Commands

Manage Analytics datasets.

-   **[analytics dataset display](#analytics-dataset-display)**  


    Displays an Analytics dataset's details.

-   **[analytics dataset list](#analytics-dataset-list)**  


    Lists Analytics datasets in the specified target org.

-   **[analytics dataset rows fetch](#analytics-dataset-rows-fetch)**  


    Fetch the rows of an Analytics dataset.


## analytics dataset display

Displays an Analytics dataset's details.

### Examples for analytics dataset display

```nolang
sf analytics dataset display -i datasetId
```

```nolang
sf analytics dataset display -n datasetApiName
```

### Command Syntax

- `sf analytics dataset display`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      [`-i` DATASETID]

      [`-n` DATASETNAME]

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

- `-i` | `--datasetid` DATASETID

    - : Optional

      Dataset ID.

      Type: id

- `-n` | `--datasetname` DATASETNAME

    - : Optional

      Dataset api name.

      Type: string

## analytics dataset list

Lists Analytics datasets in the specified target org.

### Examples for analytics dataset list

```nolang
sf analytics dataset list
```

### Command Syntax

- `sf analytics dataset list`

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

## analytics dataset rows fetch

Fetch the rows of an Analytics dataset.

### Examples for analytics dataset rows fetch

```nolang
sf analytics dataset rows fetch -i datasetId
```

```nolang
sf analytics dataset rows fetch -n datasetApiName -r csv
```

### Command Syntax

- `sf analytics dataset rows fetch`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      [`-i` DATASETID]

      [`-n` DATASETNAME]

      [`--limit` LIMIT]

      [`-r` RESULTFORMAT]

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

- `-o` TARGETORG

    - : Required

      Username or alias of the target org. Not required if the target-org configuration variable is set.

      Type: string

- `-i` | `--datasetid` DATASETID

    - : Optional

      Dataset ID.

      Type: id

- `-n` | `--datasetname` DATASETNAME

    - : Optional

      Dataset api name.

      Type: string

- `--limit` LIMIT

    - : Optional

      The maximum number of rows to include.

      Type: number

- `-r` | `--resultformat` RESULTFORMAT

    - : Optional

      Result format emitted to stdout.

      Type: enum

      Valid values are: `human`, `csv`, or `json`

      Default value: `human`


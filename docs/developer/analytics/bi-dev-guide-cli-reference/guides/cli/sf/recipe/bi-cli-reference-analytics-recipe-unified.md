---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee9c6a54f6eca68a7e65a190092161aa1a6e21b39c72da07d7b83642c354edbd
title: recipe Commands
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/bi-dev-guide-cli-reference/guides/cli/sf/recipe/bi-cli-reference-analytics-recipe-unified.md
canonical_url: https://developer.salesforce.com/docs/analytics/bi-dev-guide-cli-reference/guide/bi-cli-reference-analytics-recipe-unified.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e61de1b15c393ae344fc1da4675933b8227ad9dc0885dda7179da3a731163083
products:
  - CRM Analytics
---

# recipe Commands

Manage Analytics recipes.

-   **[analytics recipe list](#analytics-recipe-list)**  


    Lists Analytics recipes in the specified target org.

-   **[analytics recipe start](#analytics-recipe-start)**  


    Starts a Data Prep recipe.


## analytics recipe list

Lists Analytics recipes in the specified target org.

### Examples for analytics recipe list

```nolang
sf analytics recipe list
```

### Command Syntax

- `sf analytics recipe list`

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

## analytics recipe start

Starts a Data Prep recipe.

### Examples for analytics recipe start

```nolang
sf analytics recipe start --recipe recipeId
```

### Command Syntax

- `sf analytics recipe start`

    - : [`--json`]

      [`--api-version` APIVERSION]

      `-o` TARGETORG

      [`-i` RECIPEID]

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

- `-i` | `--recipeid` RECIPEID

    - : Required

      ID of the recipe to start.

      Type: id


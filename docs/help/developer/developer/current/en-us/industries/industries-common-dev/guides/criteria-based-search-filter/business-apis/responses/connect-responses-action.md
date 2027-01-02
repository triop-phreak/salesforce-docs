---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ac877a521060e4627b429fe3271356005948c4e78e6a63433b36c92c30553cc
title: Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/responses/connect-responses-action.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b7f80998a9a92a0e19ae2c8783b0c2bb3116aea166909ce94c609eb3031a8a2
products:
  - Industry Solutions
---

# Action

Output representation of the action that is returned as part of the search configuration metadata.

| Property Name     | Type   | Description                                                                                                                            | Filter Group and Version | Available Version |
| ----------------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `actionReference` | String | Action that a user can launch for a search result.                                                                                     | Small, 59.0              | 59.0              |
| `actionScope`     | String | Scope of the action that the user can launch. For example, select Global to apply the action to all record types in the search result. | Small, 59.0              | 59.0              |
| `actionType`      | String | Type of action that a user can launch.                                                                                                 | Small, 59.0              | 59.0              |
| `displayName`     | String | Name of the action that's displayed in the search page.                                                                                | Small, 59.0              | 59.0              |

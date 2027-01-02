---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae51d580c55c029ea14ed4859951a3ed77a18bab27fd64a987db3bfc270e5134
title: Actionable List Fields Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/actionable-list-members/connect-requests-actionable-list-fields-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-actionable-list-fields-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2c6070ea5d88a70e059aa374a8f01840cf5973543a9b7dd2b65a16b30fda2ad
products:
  - Industry Solutions
---

# Actionable List Fields Input

Input representation for updating an actionable list record.

## JSON Example



```nolang
{
 "actionableListFields": {
  "priority": "medium",
  "omniScriptKey": "type/subtype/English",
  "sortField": "Phone",
  "sortOrder": "Ascending",
  "isAutoAssignmentAllowed": true
 }
}
```

## Properties

| Name                      | Type    | Description                                                                                                                                    | Required or Optional | Available Version |
| ------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `omniScriptKey`           | String  | OmniScript key for associating an OmniScript with the actionable list. The format of the OmniScript key is: `CheckType/CheckSubType/Language`. | Optional             | 57.0              |
| `priority`                | String  | Priority assigned to the actionable list:<ul><li>`High`</li><li>`Medium`</li><li>`Low`</li></ul>                                               | Required             | 57.0              |
| `sortField`               | String  | The criteria in which the actionable list is sorted.                                                                                           | Optional             | 58.0              |
| `sortOrder`               | String  | The sequence in which actionable lists should be displayed (`ascending`, `descending`).                                                        | Optional             | 58.0              |
| `isAutoAssignmentAllowed` | Boolean | Indicates whether automatic assignment of new actionable list members is allowed (`true`) or not (`false`).                                    | Optional             | 59.0              |

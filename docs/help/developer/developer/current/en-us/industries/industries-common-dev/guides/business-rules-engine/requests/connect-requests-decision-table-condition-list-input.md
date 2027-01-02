---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1ec78c95ddd2ecf26f2ae9311bba1b500d86f6fb6abd0810ab2fe80b5f88e6d
title: Decision Table Condition List Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-table-condition-list-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-condition-list-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6f23f1b9f58a13c35fa3afd11d21df2d72fd66408fa0bb576d159a5e6a91ea8f
products:
  - Industry Solutions
---

# Decision Table Condition List Input

Input representation of the Decision Table condition list.

## Properties

| Name         | Type                                                                       | Description                                                                                              | Required or Optional | Available Version |
| ------------ | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `conditions` | [Decision Table Condition](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-condition.md)[] | The details of the decision table conditions on which the decision table executes and provides outcomes. | Required             | 58.0              |

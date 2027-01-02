---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 671cd215b1b0aebce07ddaa7405acb9eda8ab1f9700f37ce78c46e50a3b765f6
title: "Type Alias: OrgStatesMap"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/OrgStatesMap.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/OrgStatesMap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7aca27129cfb655a29cef31adf6211a1be33a2ec50953f76789776f401f1911
products:
  - Tableau Next
---
# Type Alias: OrgStatesMap

> **OrgStatesMap**: `Map`\<`string`, [`OrgStateInfo`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/OrgStateInfo.md)\>

Represents a map of org status, where the org URL maps to the `OrgStateInfo` for the org.

**Multi-org Context:** This map is used in `BootstrapResponse` and `LogoutResponse` to track the state of each org in a multi-org configuration. Keys are Lightning URLs (e.g., `https://yourorg.lightning.force.com`).

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eaf73aa71afeed505e96e6e36c96b3ce074a3d00d0037f365d8990d894a5373b
title: "Type Alias: OrgStatesMap"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/OrgStatesMap.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/OrgStatesMap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa3f453cadba888018a4e4b929012922a4c750ee66baf7030a595223027d87f9
products:
  - Tableau Next
---
# Type Alias: OrgStatesMap

> **OrgStatesMap**: `Map`\<`string`, [`OrgStateInfo`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/OrgStateInfo.md)\>

Represents a map of org status, where the org URL maps to the `OrgStateInfo` for the org.

This map is used in `BootstrapResponse` and `LogoutResponse` to track the state of each org in a multi org configuration. Keys are Lightning URLs (e.g., `https://yourorg.lightning.force.com`).

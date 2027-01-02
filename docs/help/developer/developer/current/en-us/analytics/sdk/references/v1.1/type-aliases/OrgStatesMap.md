---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11a6e63180c3e7dc1042ebf768d2da8134744233357c6cc24a12272787a82495
title: "Type Alias: OrgStatesMap"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/OrgStatesMap.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/OrgStatesMap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52c324ee0f6f79cdb96e1dafc2efa875d3b05e65802bc9ebcf0875e1221beba6
products:
  - Tableau Next
---
# Type Alias: OrgStatesMap

> **OrgStatesMap**: `Map`\<`string`, [`OrgStateInfo`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/OrgStateInfo.md)\>

Represents a map of org status, where the org URL maps to the `OrgStateInfo` for the org.

**Multi-org Context:** This map is used in `BootstrapResponse` and `LogoutResponse` to track the state of each org in a multi-org configuration. Keys are Lightning URLs (e.g., `https://yourorg.lightning.force.com`).

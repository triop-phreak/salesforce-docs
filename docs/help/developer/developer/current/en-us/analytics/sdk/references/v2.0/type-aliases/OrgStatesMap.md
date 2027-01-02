---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db4534bc498690d7c76800a750e76145bfd6099abccd60e3f6b8a1c591650255
title: "Type Alias: OrgStatesMap"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/OrgStatesMap.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/OrgStatesMap.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1bffc044d56e12321bb2e856abc964ca1eade2023b4c778447681a91a4683c7f
products:
  - Tableau Next
---
# Type Alias: OrgStatesMap

> **OrgStatesMap**: `Map`\<`string`, [`OrgStateInfo`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/OrgStateInfo.md)\>

Represents a map of org status, where the org URL maps to the `OrgStateInfo` for the org.

**Multi-org Context:** This map is used in `BootstrapResponse` and `LogoutResponse` to track the state of each org in a multi-org configuration. Keys are Lightning URLs (e.g., `https://yourorg.lightning.force.com`).

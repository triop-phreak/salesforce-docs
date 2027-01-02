---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 670d38f7d740d173b831800791f8f129e5cb893ebb99b0577ab52e248bcedcc6
title: Restricted Access to Salesforce Global Variables
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwc/lightning-components-security/guides/locker/locker-restricted-globals.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-components-security/guide/locker-restricted-globals.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d84633001a22cbba35388d3d40b395bc051cb85cc5f2ea6eb52c30192343e206
products:
  - Security
---
# Restricted Access to Salesforce Global Variables

Lightning Locker blocks access to some global JavaScript objects that are available to other Salesforce features.

[Lightning web components (LWC)](https://developer.salesforce.com/docs/platform/lwc/guide/get-started-introduction.html) **don't have access** to:

- `$A`
- `Aura`
- `Sfdc`
- `sforce`

Locker restricts access to these objects for Lightning web components because they are either deprecated or can lead to cross-framework dependencies.

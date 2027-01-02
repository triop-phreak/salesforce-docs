---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ac46f8497aedc111d04957c7f743b173a0c9023ea35d0f51b1b20dca8a4fbb41
title: Guest Users Not Seeing Published API Versions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-community-manager/troubleshooting-guest-users-not-seeing-published-api-versions.md
canonical_url: https://docs.mulesoft.com/api-community-manager/troubleshooting-guest-users-not-seeing-published-api-versions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9ea44ef5aea39d3a1b3078bfcd55229a65437e1d73d695a7d1f0e390a4d7d2cc
description: MuleSoft Documentation Site
products:
  - API Community Manager
latest: true
---
---
product: API Community Manager
---

# Guest Users Not Seeing Published API Versions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

If guest users do not see published API versions that have been set to be visible for everyone:

1.  Open Salesforce setup.

2.  Open the sharing rules.

3.  Ensure that the sharing rule for the object `CommunityApi` matches your community name exactly,
    including spacing and letter case.

## See Also

- [Known Issues](https://help.salesforce.com/s/issues)

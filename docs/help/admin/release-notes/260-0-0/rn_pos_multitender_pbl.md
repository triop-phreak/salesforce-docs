---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 824bbb6796bfa35548ccbaa9abe7a6188a6428e5cf76fbbf3d98a12029b48153
title: Support Multitender Flows for In-Store Pay by Link
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_pos_multitender_pbl.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_multitender_pbl.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1014b72913577b8e2b60ecce11a23fdfe2e1fca3c5b1d6b122bae7589ebb5552
description: The in-store pay by link workflow now supports multitender scenarios. The workflow also verifies that the entire order amount is paid before returning an approved status to store associates. The system now validates that the sum of all payments equals the full order total before finalizing the sale. Previously, the POS app incorrectly treated a partial payment as a completed transaction and immediately showed the confirmation page.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Support Multitender Flows for In-Store Pay by Link

The in-store pay by link workflow now supports multitender scenarios. The workflow also verifies that the entire order amount is paid before returning an approved status to store associates. The system now validates that the sum of all payments equals the full order total before finalizing the sale. Previously, the POS app incorrectly treated a partial payment as a completed transaction and immediately showed the confirmation page.

**Where:** This change applies to Point of Sale.

#### See Also

- [_Salesforce Help_: Configure PBL in Retail Cloud CMS (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_pos_checkout_pbl_cms_configure.htm&language=en_US)
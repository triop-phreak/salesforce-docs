---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd8b46c42d9413a07c45269ca04a5b58605854c401fe465c4fccdfd82bb97dee
title: Update Community Record Detail Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_mort_update_comm_rec_det_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_mort_update_comm_rec_det_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3406aad32dbae30f7d721303db4ba24dd5eff0fbe473d002bb14501242084533
description: Add mortgage flows and a list of document checklist items to the Record Detail page in communities.
products:
  - Financial Services
release: "264"
---
# Update Community Record Detail Page

Add mortgage flows and a list of document checklist items to the Record Detail page in communities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Ensure that communities are enabled and you have at least one customer community created for your organization.

1. From Setup, in the Quick Find box, enter Communities, and then select **All Communities**.
2. On the All Communities page, click **Builder** next to the community where you want to update the record detail page.
3. On the Home page, click the drop-down arrow to the right of Home and select **Record Detail**.
4. Drag the Flow component onto the page.
5. In the Flow property window, set Flow to the name of your borrower flow and enable Pass record ID into this variable.
6. Drag another Flow component onto the page.
7. In the Flow property window, set Flow to the name of your assets and liabilities flow and enable Pass record ID into this variable.
8. Repeat steps 6 and 7 for other mortgage flows that you want your users to fill out.
9. Drag the Record List component onto the page.
10. In the Record List property window, set Object Name to **Document Checklist Item**.
11. Publish the changes to your community.
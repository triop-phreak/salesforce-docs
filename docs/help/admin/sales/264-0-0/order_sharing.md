---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7cec9c1a0678d45ed9c8a2ab65159a1cf8d1a610eed29714c401310f50684589
title: Share Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/order_sharing.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.order_sharing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d44a4c3822341d2f007c88871a962b502f9d862c1533d0387f2c63d2b2b5e436
description: Your Salesforce admin defines your company’s default sharing model. You can change this model to extend sharing to more users than the default allows. You can’t change the sharing model to make it more restrictive than the default.
products:
  - Sales Cloud
release: "264"
---
# Share Orders

Your Salesforce admin defines your company’s default sharing model. You can change this model to extend sharing to more users than the default allows. You can’t change the sharing model to make it more restrictive than the default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

1. To view and manage sharing details, click **Sharing** on the order detail page.
    
    The Sharing Detail page lists the users, groups, roles, and territories that have sharing access to the order. The Sharing button isn’t available when the organization-wide default for orders is controlled by the parent.
2. To grant access to the record for other users, groups, roles, or territories, click **Add**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note You can share orders only with people who have “Read” permission on orders.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2b75750f2f28b1e567dae64a532ac8dae4d520a6783e7aaaa068701548d0411
title: Remove a Promotion
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_promotions_remove.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_remove.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45ec83e6b94b93c766570e5d8694df8c12583517d580d500b4911aa9603816e3
description: You can remove a promotion from your store temporarily or permanently.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Remove a Promotion

You can remove a promotion from your store temporarily or permanently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Promotions**.
3. Select the promotion.
4. To remove the promotion temporarily:
    1. Click **Edit**.
    2. To deactivate the promotion, deselect **Active**.
    3. To end the promotion sooner, change the end date and time.
    4. Save your work.
5. To remove the promotion permanently:
    1. Click **Delete**.
    2. In the confirmation window, click **Delete** to confirm.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)
        
        Note If a promotion is connected to an order, you can’t delete it. To stop the promotion from being applied to new transactions, update its end time or deactivate it.

#### See Also

- [Commerce Promotions](https://help.salesforce.com/s/articleView?id=commerce.comm_promotions_create_manage.htm&release=264.0.0&type=5 "Enhance your B2B store by adding customized promotions. Create segments, discounts, qualifiers, and coupons for the right customers to receive the right deals. Highlight promotions for eligible customers on store pages and during checkout to boost engagement and sales.")
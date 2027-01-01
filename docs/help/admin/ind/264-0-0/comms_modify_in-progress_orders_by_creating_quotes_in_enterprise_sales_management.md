---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39e69f82737ec9fb8b78a75e7a11d130df3403a4d7dac3b532ae9a143a1499dc
title: Modify In-Progress Orders by Creating Quotes in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_modify_in-progress_orders_by_creating_quotes_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_modify_in-progress_orders_by_creating_quotes_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7da3647a193e378824bc011e3bc7967d2adac505b235f6465c4d4812c7adc97b
description: Amend in-progress orders by creating supplemental or follow-on quotes based on the Point of No Return (PONR) status of the orders. Change product configurations, quantities, or add new products.
products:
  - Communications
release: "264"
---
# Modify In-Progress Orders by Creating Quotes in Enterprise Sales Management (Managed Package)

Amend in-progress orders by creating supplemental or follow-on quotes based on the Point of No Return (PONR) status of the orders. Change product configurations, quantities, or add new products.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |

After you click **Create Final Orders**, the Order record page shows the primary order and all the suborders. You can amend an in-progress suborder from the suborder record page. If the suborder hasn't reached PONR, then you can create a supplemental amend quote and a supplemental order that supersedes the original suborder. If the suborder has reached PONR, then you can create a follow-on amend quote and a follow-on order and the original suborder remains in an in-progress status.

However, you cannot modify in-progress suborders if the parent enterprise order was created directly from the account page, as this flow does not capture the Opportunity ID. Without a populated OpportunityId, the system cannot generate the quote required to amend the suborder.

1. On the Suborder record page, click **Amend Order to Quote**.
    
    ![The Amend Quote to Order button on the Suborder record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/amend_order_quote.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note If you don't find the Amend Order to Quote button, then configure the Suborder record page layout to add it. For information on how to edit page layouts, see [Page Layouts.](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5&language=en_US)
    
    If the suborder has reached PONR, approve the follow-on order request in the confirmation window.
    
    If the suborder hasn't reached PONR, then a supplemental amend quote is created, and if the suborder has reached PONR, then a follow-on amend quote is created. The Summary tab of the enterprise quote page appears.
2. Edit quote line items to change product configurations and quantities, or add new products to the quote as required.
3. Click **Create Amended Order**.
    
    ![The Create Amended Order button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/create_amended_quote_esm_inflight.jpg)
    
    A new supplemental or follow-on suborder is created based on the PONR status of the original order, and the new suborder record page appears.
4. Go to the primary order record page, refresh it, and then click the **Suborders** tab.
    
    If you created a supplemental suborder, then the status of the original suborder appears as Amend Requested and the status of the amended suborder appears as Ready to Submit. If you created a follow-on suborder, then the status of the original suborder remains In-Progress and the status of the amended suborder appears as Ready to Submit.
5. Click the Actions menu for the amended suborder, and then select **Submit**. ![The Actions menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/actions_menu_for_quote_line_item_move_plan2.png) 
    
    If you created a supplemental suborder, then the status of the original suborder appears as Superseded and the status of the amended suborder appears as In-Progress. If you created a follow-on suborder, then the status of the original suborder appears as In-Progress and the status of the amended suborder appears as Queued.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note For information about how to view and submit queued orders, see [Future-Dated Orders and Order Queuing in CPQ.](https://help.salesforce.com/s/articleView?id=ind.comms_future_dated_orders_and_order_queuing_in_cpq.htm&language=en_US)
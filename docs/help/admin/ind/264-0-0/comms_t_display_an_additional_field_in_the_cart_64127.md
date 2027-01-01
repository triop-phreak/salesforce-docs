---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 039d7761a31db36891ca316e6c3222ea327572143422efd65073cd1ef951a283
title: Display an Additional Field in the Enterprise Sales Management Cart (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_display_an_additional_field_in_the_cart_64127.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_display_an_additional_field_in_the_cart_64127.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2eae5ac5bba492d33f416613a1f79586972b34fe0f5c4ea19abbb15b99ae6d53
description: When you're configuring products in the cart, you might want to view additional fields on the shopping cart page.
products:
  - Communications
release: "264"
---
# Display an Additional Field in the Enterprise Sales Management Cart (Managed Package)

When you're configuring products in the cart, you might want to view additional fields on the shopping cart page.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

For example, let's say you have a field that allows you to specify a manual one-time discount, but this field isn't displayed on the page when you're configuring products.

To display an additional field in the shopping cart UI, update the **b2bSampleApp** card:

1. The **b2bSampleApp** card can't be updated directly, so start by cloning the card:
    1. Go to Setup.
    2. In **Quick Find**, enter Lightning and click **Lightning Components**.
    3. In the list of Lightning components, go to **cfB2bSampleAppCard**. Click **Del** and then click **OK** to confirm.
    4. In the App Launcher, enter Cards and click **Vlocity Cards**.
    5. Open **b2bSampleAppCard** and then click **Clone**.
    6. Enter a name in **Layout Author** and click **Save**.
2. Go to the Layout Session Variables section of the card. You can update each of these variables, as required. For this example, update the **b2bOfferConfig** session variable.
    1. Click **Edit JSON** to view the layout JSON. This allows you to view the session variable values easily.
    2. Go to the `sessionVars` node in the JSON and look for `b2bOfferConfig`.
    3. In the `fields` node, add the following JSON:
        
        ```json
        {
        	"label": "One Time Manual Discount",
        	"valueMap": "vlocity_cmt__OneTimeManualDiscount__c",
        	"dataType": "Currency"
        
        }
        ```
3. Activate the card.
    
    The Enterprise Sales Management UI displays the additional field with the label **One Time Manual Discount**.
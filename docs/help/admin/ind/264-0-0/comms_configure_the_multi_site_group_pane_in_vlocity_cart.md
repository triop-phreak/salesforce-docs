---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c5fd405eb201fd54f62814fc612c5f2ec7221513d0de51a81e6f3f69ab2dfe2
title: Configure the Multi-Site Group Pane in Industries Cart
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_the_multi_site_group_pane_in_vlocity_cart.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_multi_site_group_pane_in_vlocity_cart.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e49d00dc89435057791bce4afacdb95966585a9fd7f2d1f2ae2a9ef11f6bac1
description: You can modify the multiservice-cpq-group-list card and template to configure the Multi-Site group pane. The group pane is the pane on the left of Industries Cart and includes the group name of the service points, the market identifier, and the name of the premises. You can modify the appearance of the group pane by adding new fields, hiding the default fields, or changing the layout depending on your specific business needs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Multi-Site Group Pane in Industries Cart

You can modify the multiservice-cpq-group-list card and template to configure the Multi-Site group pane. The group pane is the pane on the left of Industries Cart and includes the group name of the service points, the market identifier, and the name of the premises. You can modify the appearance of the group pane by adding new fields, hiding the default fields, or changing the layout depending on your specific business needs.

![Industries Cart with the Group Pane on the left.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/multi_site_pricing_complete.png)

To configure the Multi-Site group pane:

1. Log in to Salesforce.
2. Go to the App Launcher.
3. Search for and open Vlocity Cards.
4. Search for and open the multiservice-cpq-group-list card.
    
    The multiservice-cpq-group-list card is displayed.
    
    ![The multiservice-cpq-group-list Card](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/multi_service_point_card.png)
5. Click the **Edit Template** link to modify the multiservice-cpq-group-list template.
    
    The template appears in HTML view. Modify the code to display Premises instead of Market Identifier in the Industries Cart view. For example, delete the groupedItem for Market Identifier and replace it with groupedItem for Premises.
    
    ```
    <span class = "slds-truncate"
    title = "{{groupedItem.Name.value}}"> <a href = "{{groupedItem.quoteURL}}"> {
      {
       groupedItem[$root.nsPrefix + 'MarketIdentifier__c'].value
      }
     } </a>
    </span>
    ```
    
    ![Some of the multiservice-cpq-group-list template code.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/multi_service_template_html.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    The `groupedItem` JSON field contains all the default columns that appear in the service points results list.
6. Click **Save**.
7. Slide the **Activate** button to deactivate the multiservice-cpq-group-list card.
8. Add your custom fields in the Input Map section to view the field details from the API.
    
    This is a comma-separated list.
9. Click **Activate**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81201db6773e99debf2fa51b40c46f937083b48c0fc1a185c3bcc58d2d7b1e95
title: Configure a Vlocity Card on a Community Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adding_a_vlocity_card_to_a_lightning_or_community_page_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_vlocity_card_to_a_lightning_or_community_page_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55fe386d44899373c95713decf9bf0fd2ab8df09b5874da62778ec41ad9e9d5f
description: For the managed package runtime, configure a Vlocity Cards Lightning component on a Community page.
products:
  - Omnistudio
release: "264"
---
# Configure a Vlocity Card on a Community Page (Managed Package)

For the managed package runtime, configure a Vlocity Cards Lightning component on a Community page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In your org, go to Setup > All Communities. Click the **New Community** button to create a new community. Or, choose an existing community to open by clicking **Builder** next to its name. For information on the Community Builder, see [Community Builder Overview](https://help.salesforce.com/articleView?id=community_designer_overview.htm&type=5&language=en_US).
2. Click the blue and white lightning icon to open the Components pane. From the list of Custom Components, select **Vlocity Cards** and drag it to the canvas area.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_cards_lightning_component_community_canvas.png)
3. In the properties pane that pops up, select a Card Layout from the **Layout Name** dropdown list.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_cards_lightning_component_community_layoutname.png)
4. (Optional) Enter values for these properties:
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
    
    Important
    
    **Record ID**: The record Id for the object on the community page is automatically passed into the Record Id field as the {!recordId} parameter.
    
    - **Custom Community Page URL**: If the Card component uses Omniscripts, add the relative URL of the community page created to display Omniscripts, such as "/omnipage".
    - **Disable Cache**: Select this checkbox to prevent the Layout, Cards and Templates from being read from the offline cache.
    - **Max Height(px)**: To restrict the height and make the component scrollable, add a height in pixels, such as 600.
    - **Custom Visualforce Page**: To override the default Visualforce page used to render Cards, select a custom Visualforce page from the dropdown list.
    - **Background**: To override the default #FFFFFF background color, enter a hex color code such as #000000.
    - **Theme**: To set the CSS style sheet, select **slds** or **newport** from the dropdown list.
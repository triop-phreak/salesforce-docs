---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3c29ad7650b3f6589d9eb32f815756d478b95b25eec0bfa8c33c3d91a911963
title: Adding a Vlocity Card to a Lightning or Community Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adding_a_vlocity_card_to_a_lightning_or_community_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_vlocity_card_to_a_lightning_or_community_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d569db0c971e7600756db8a50505288cee7cecedd1005796e8f5927ea2417e77
description: For the managed package runtime, configure a Vlocity Cards Lightning component to render a Card Layout on a custom Lightning page or a Community page.
products:
  - Omnistudio
release: "264"
---
# Adding a Vlocity Card to a Lightning or Community Page (Managed Package)

For the managed package runtime, configure a Vlocity Cards Lightning component to render a Card Layout on a custom Lightning page or a Community page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

To configure a Vlocity LWC component to render an LWC enabled Card Layout, see [Adding an LWC Card to a Lightning or Community Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_an_lwc_card_to_a_lightning_or_community_page.htm&release=264.0.0&type=5 "For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.").

To configure a Vlocity Cards Lightning component on a custom Lightning page:

1. In your org, go to Setup > Lightning App Builder. Click the **New** button to create a new app. Or, choose an existing app to open by clicking **Edit** next to its name. For information on the Lightning App Builder, see [Lightning App Builder](https://help.salesforce.com/articleView?id=lightning_app_builder_overview.htm&language=en_US).
2. From the Lightning components pane, drag the **Vlocity Cards** component from the list of Custom - Managed components into the canvas area.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_cards_lightning_component_to_canvas2.png)
3. In the properties pane, select a Card Layout in the **Layout Name** dropdown list.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/vlocity_cards_lightning_component_layoutname.png)
4. (Optional) Enter values for these properties:
    
    - **Disable Cache**: Select this checkbox to prevent the Layout, Cards and Templates from being read from the offline cache.
    - **Max Height(px)**: To restrict the height and make the component scrollable, add a height in pixels, such as 600.
    - **Custom Visualforce Page**: To override the default Visualforce page used to render Cards, select a custom Visualforce page from the dropdown list.
    - **Background**: To override the default #FFFFFF background color, enter a hex color code such as #000000.
    - **Theme**: To set the CSS style sheet, select **slds** or **newport** from the dropdown list.
    - **Set Component Visibility**: To control when a component appears on a Lightning page, see [Dynamic Lightning Pages](https://help.salesforce.com/articleView?id=lightning_page_components_visibility.htm&type=5&language=en_US).

- **[Configure a Vlocity Card on a Community Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_vlocity_card_to_a_lightning_or_community_page_1.htm&release=264.0.0&type=5)**  
    For the managed package runtime, configure a Vlocity Cards Lightning component on a Community page.
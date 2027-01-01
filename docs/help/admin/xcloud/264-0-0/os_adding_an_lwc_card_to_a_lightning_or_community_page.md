---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6be9d403fef059867ff64dbf631362dfe2685a9d3cdfab3fef842ae1d73f389e
title: Adding an LWC Card to a Lightning or Community Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adding_an_lwc_card_to_a_lightning_or_community_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adding_an_lwc_card_to_a_lightning_or_community_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0af2f5249626a061c8e1e23695b4e2003af8fab641be17ab888cec7353a9b78e
description: For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.
products:
  - Omnistudio
release: "264"
---
# Adding an LWC Card to a Lightning or Community Page (Managed Package)

For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

After [enabling and activating your LWC Card](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_an_lwc_card_layout.htm&release=264.0.0&type=5 "For the managed package runtime, create an LWC card layout to enable Vlocity Lightning web components."), add your card to a Lightning Page or Community Page.

1. To add an LWC Card to a Lightning Page, perform the following tasks:
    
    1. In your org, go to Setup > Lightning App Builder and click **Edit** for an existing Lightning app to open the Lightning App Builder.
    2. From the Lightning Components pane, find your generated Card Lightning web component from the list of **Custom** components and drag it to the canvas area.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
        
        Important
        
        By default, active layouts are visible for all page types in the Lightning App Builder. If you don't see your LWC Card, confirm that it is active and available to your Custom, Home, or Record page app. In your Card, check that the correct **Target Name** is checked in your **Show XML Interface** settings. See [Configuring the Metadata Values for an LWC Card (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_configuring_the_metadata_values_for_an_lwc_card.htm&release=264.0.0&type=5 "For the managed package runtime, configure the metadata values for an LWC card from a visual editor in the card layout instead of updating the configuration file manually.").
    3. (Optional) In the properties pane, set **Component Visibility**. See [Dynamic Lightning Pages](https://help.salesforce.com/articleView?id=lightning_page_components_visibility.htm&type=5&language=en_US).
    4. Save and Activate your app.
2. To add an LWC Card to a Community Page, perform the following tasks:
    
    1. In your org, go to Service Setup > All Communities and click **Builder** for an existing Community to open the Community Builder.
    2. Click the blue and white lightning bolt icon on the left to open the Components pane.
    3. From the list of **Custom Components** in the Components pane, find the name of your generated Card Lightning web component and drag the Card to the canvas area.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
        
        Important
        
        If you don't see your LWC Card, confirm that it is active and available to the Community Builder. In your Card, check that the appropriate **Target Name** is checked in your **Show XML Interface** setting. See the Show XML Interface step in [Creating an LWC Card Layout (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_an_lwc_card_layout.htm&release=264.0.0&type=5 "For the managed package runtime, create an LWC card layout to enable Vlocity Lightning web components.").
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)
        
        Important
        
        If your LWC Card uses the `{{params.id}}` context variable in an Input Map to pass a context Id to an Apex Remote, Omnistudio Data Mapper, or Integration Procedure data source, to view the record data on the LWC Card on your Community page, you must create and configure a recordId property. See [Accessing the Context Id of an LWC Card on a Community Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_accessing_the_context_id_of_an_lwc_card_on_a_community_page.htm&release=264.0.0&type=5 "For the managed package runtime, on a Community page, to view record data on an LWC Card that uses the {{params.id}} context variable in an Input Map to pass a context Id to an Apex Remote, Omnistudio Data Mapper, or Integration Procedure data source, you must add and configure a recordId property. Add the recordId property in your LWC Card's configuration file, then configure the property on the Community page.").
    4. (Optional) In the properties pane, set **Component Visibility**. See [Dynamic Lightning Pages](https://help.salesforce.com/articleView?id=lightning_page_components_visibility.htm&type=5&language=en_US).
    5. Preview or Publish your community.
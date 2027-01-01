---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f86e195cdaa1da01d47bafdac18b8240284baad7562ac8222a4004af8d29d0ce
title: LWC Cards Considerations (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_lwc_cards_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_lwc_cards_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc6189fc04d638d7ebe35c25d056a174bddfdb9c3982c215feb6ad0b0bcb3070
description: For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.
products:
  - Omnistudio
release: "264"
---
# LWC Cards Considerations (Managed Package)

For the managed package runtime, beginning with the Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19 releases, Vlocity supports the Salesforce Lightning Web Component programming model.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

LWC Cards do not support all functions, features, and data sources that Angular Cards support.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_important.png)

Important

See [LWC Cards Changes and Enhancements (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_lwc_cards_changes_and_enhancements.htm&release=264.0.0&type=5 "For the managed package runtime, LWC Cards contain changes to existing features that affect the configuration and performance of an LWC Flexcard. See LWC Cards Considerations for unsupported features and functionality.") for new features and enhancements.

## Considerations for Vlocity Insurance and Health Winter '20

## Unsupported Features

- [Angular Card templates](https://help.salesforce.com/s/articleView?id=xcloud.os_template_designer.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity Templates provide the structure for Omniscript elements and Cards Framework components, such as a layout that includes the associated cards and card states. The template enables you to work directly with HTML to provide organizational structure, CSS/SASS to provide style, and AngularJS to loop through data from data sources.")
- [Template Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_template_designer.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity Templates provide the structure for Omniscript elements and Cards Framework components, such as a layout that includes the associated cards and card states. The template enables you to work directly with HTML to provide organizational structure, CSS/SASS to provide style, and AngularJS to loop through data from data sources.")
- [Zones](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_zones.htm&release=264.0.0&type=5 "For the managed package runtime, zones enable you to arrange the information on a card layout into sections. Create zones in the Template Designer, add the zones to a layout in the Card Designer, then add cards or nested layouts inside the zones.")
- [Placeholders](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_placeholder.htm&release=264.0.0&type=5 "For the managed package runtime, create placeholders in the Template Designer to insert additional fields into card states in the Card Designer. For example, to add a unique title for escalated case cards, select the card-active-placeholders-slds card template, and enter Escalated for the value of the Title placeholder.")

## Unsupported Deployment Options

LWC Cards do not support any off-platform deployment. See [Cards Framework Web Deployment Options (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_web_deployment_options.htm&release=264.0.0&type=5 "For the managed package runtime, you can deploy Omnistudio for Managed Packages components, including Omniscripts and Cards Framework components, outside of Salesforce. This type of deployment is also called off-platform. You can use these components in an external server with or without an active connection to a Salesforce org. You can deploy components to a Heroku web server or to Adobe Enterprise Manager.")

## Considerations for Vlocity Insurance and Health Summer '19 and Vlocity Communications, Media, and Energy Fall '19

## Unsupported Features

- [Angular Card templates](https://help.salesforce.com/s/articleView?id=xcloud.os_template_designer.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity Templates provide the structure for Omniscript elements and Cards Framework components, such as a layout that includes the associated cards and card states. The template enables you to work directly with HTML to provide organizational structure, CSS/SASS to provide style, and AngularJS to loop through data from data sources.")
- [Template Designer](https://help.salesforce.com/s/articleView?id=xcloud.os_template_designer.htm&release=264.0.0&type=5 "For the managed package runtime, Vlocity Templates provide the structure for Omniscript elements and Cards Framework components, such as a layout that includes the associated cards and card states. The template enables you to work directly with HTML to provide organizational structure, CSS/SASS to provide style, and AngularJS to loop through data from data sources.")
- [Zones](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_zones.htm&release=264.0.0&type=5 "For the managed package runtime, zones enable you to arrange the information on a card layout into sections. Create zones in the Template Designer, add the zones to a layout in the Card Designer, then add cards or nested layouts inside the zones.")
- [Placeholders](https://help.salesforce.com/s/articleView?id=xcloud.os_creating_a_placeholder.htm&release=264.0.0&type=5 "For the managed package runtime, create placeholders in the Template Designer to insert additional fields into card states in the Card Designer. For example, to add a unique title for escalated case cards, select the card-active-placeholders-slds card template, and enter Escalated for the value of the Title placeholder.")
- [Custom Actions](https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_custom_action_to_a_card.htm&release=264.0.0&type=5 "For the managed package runtime, add actions directly on a card with Custom Actions. Custom Actions perform faster than standard Vlocity Actions but have fewer configuration options.")
- Click Tracking

## Unsupported Data Sources

- [Streaming API](https://help.salesforce.com/s/articleView?id=xcloud.os_vlocity_streaming_api_data_sources_1.htm&release=264.0.0&type=5 "For the managed package runtime, streaming API lets you push a stream of notifications from Salesforce to client apps based on criteria that you define. It has a persistent connection that continues to deliver new data as it becomes available, rather than using client polling. Polling is the most traditional way to get data from a data source that produces the stream of events and updates. The client makes requests periodically, and the server sends data if there is a response. In case there is no data to be sent by the server, an empty response is returned.")
- Async/Queueable support on Integration Procedures and Apex Remotes

## Unsupported Deployment Options

LWC Cards do not support any off-platform deployment. See [Cards Framework Web Deployment Options (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_web_deployment_options.htm&release=264.0.0&type=5 "For the managed package runtime, you can deploy Omnistudio for Managed Packages components, including Omniscripts and Cards Framework components, outside of Salesforce. This type of deployment is also called off-platform. You can use these components in an external server with or without an active connection to a Salesforce org. You can deploy components to a Heroku web server or to Adobe Enterprise Manager.").
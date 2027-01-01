---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f509949490c59f9cc78f83adfc040fd2b577453b22ff37ecdaf93a18bcd9e4c8
title: Navigate to the Current Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_the_current_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_the_current_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26f44cbd2470ded10c909a39bf81379002ec5e603f666e6ccb775ec100002cfe
description: For the managed package runtime, update and navigate to the current page from an Omniscript by using the Current Page PageRefrence Type in a Navigate Action.
products:
  - Omnistudio
release: "264"
---
# Navigate to the Current Page (Managed Package)

For the managed package runtime, update and navigate to the current page from an Omniscript by using the Current Page PageRefrence Type in a Navigate Action.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Configure the Navigate Action's additional properties and view alternative page reference types. For more information, see [Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.").

1. Set the **PageReference type** property to **Current Page**.
2. Apply updates to the current page by passing parameters that use a URL query string format in the **Target Params** property. Parameters must have a c\_\_ prefix. This field supports Merge fields.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/owc_navigate_current_page.png)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79a30d66d1b12b4644de4fe0c3facc435a36e0ec15d1ae163e585e4dfbda7e2f
title: Navigate to a Web Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_a_web_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_a_web_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e748ff8a535e2f3e1260151d19a5450f4a82654ec9e92e44eda96bfb3a358837
description: For the managed package runtime, navigate to a Web page from an Omniscript by using the PageReference Type.
products:
  - Omnistudio
release: "264"
---
# Navigate to a Web Page (Managed Package)

For the managed package runtime, navigate to a Web page from an Omniscript by using the PageReference Type.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Configure the Navigate Action's additional properties and view alternative page reference types. For more information, see [Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.").

1. From the properties panel for the Navigate action, set the **PageReference Type** to **Web Page**.
2. Enter the full URL for a web page into the **Web URL** field.
    
    For example, to navigate to Google, enter https://google.com.
    
    The referring tab with the Omniscript is replaced. To refresh the web page, navigate to or reload the page.
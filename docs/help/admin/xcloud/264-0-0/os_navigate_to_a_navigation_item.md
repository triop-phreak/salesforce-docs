---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f29a55042f94b96f5bf07e3903830dedc59fbf758310a840ad3691cba88b4cb
title: Navigate to a Navigation Item (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_a_navigation_item.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_a_navigation_item.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8024d72363db2c6b43aa950b6dab4ca2e1e183cf7b076d33c0d7e07cb520ea63
description: For the managed package runtime, navigate from an Omniscript to a custom tab displaying mapped content by using the Navigate Action Navigation Item PageReference Type.
products:
  - Omnistudio
release: "264"
---
# Navigate to a Navigation Item (Managed Package)

For the managed package runtime, navigate from an Omniscript to a custom tab displaying mapped content by using the Navigate Action Navigation Item PageReference Type.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Configure the Navigate Action's additional properties and view alternative page reference types. For more information, see [Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.").

1. Set the **PageReference type** property to **Navigation Item**. This field supports Merge fields.
2. Find the Custom Tab's Tab Name and Namespace prefix, and enter it into the **Tab Name** field using the format NS\_\_TabName, where **NS** is the namespace of the Tab. For more information on Tabs, see [Create Lightning Page Tabs](https://help.salesforce.com/articleView?id=creating_flexipage_tabs.htm&type=5&language=en_US). This field supports Merge fields.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fa1c5695f6faabb664627457ae19f392d4e9b73fa85f068bf3d9817650c5d7c
title: Navigate to a Named Page or Community Named Page (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_navigate_to_a_named_page_or_community_named_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_to_a_named_page_or_community_named_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bfa0f6c43a7013d7f443c84a798d3bc29b839026634c8031c9759075ad4b77e
description: For the managed package runtime, beginning with Vlocity Insurance and Health Spring '20, direct users to a standard or community page by using the Named Page or Community Named Page PageReference Type.
products:
  - Omnistudio
release: "264"
---
# Navigate to a Named Page or Community Named Page (Managed Package)

For the managed package runtime, beginning with Vlocity Insurance and Health Spring '20, direct users to a standard or community page by using the Named Page or Community Named Page PageReference Type.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Before You Begin

Configure the Navigate Action's additional properties and view alternative page reference types. See [Navigate Action (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_navigate_action.htm&release=264.0.0&type=5 "For the managed package runtime, navigate to various Salesforce experiences from Omniscript using the Navigate Action element.").

1. Set the **PageReference type** property to Named Page , or if the page exists in a Community, select Community Named Page.
2. In the **Page Name** field, enter the API for the page name. API Names for custom pages must include \_\_c in the API Name. This field supports Merge fields.
3. Activate and preview the Omniscript to test the behavior of the navigation.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 16c50a05bfe373f119ccf13ef963f81ab1cee5ff2a395a4532e9175f31c2e9d1
title: Reviewing or Modifying a Submitted Omniscript (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_reviewing_or_modifying_a_submitted_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_reviewing_or_modifying_a_submitted_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 117cc9edb3af93b1a209192fd76bada82ea6244d816c137b19125ecebab8b9b3
description: For the managed package runtime, to enable a user to review or modify a submitted Omniscript in the Application object, modify the Application page layout to include the Review button and ApplicationDataJSONPage Visualforce section.
products:
  - Omnistudio
release: "264"
---
# Reviewing or Modifying a Submitted Omniscript (Managed Package)

For the managed package runtime, to enable a user to review or modify a submitted Omniscript in the Application object, modify the Application page layout to include the Review button and ApplicationDataJSONPage Visualforce section.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

Vlocity Communications does not include the Application custom object tab. To learn how to create a new custom object tab, see [Create a Custom Tab](https://help.salesforce.com/HTViewHelpDoc?id=creating_custom_object_tabs.htm&language=en_US) in the Salesforce Help.

1. From Setup, click **Create**, and then click **Objects**, and then click **Application**.
2. Scroll down to the Page Layouts section and click **Edit** next to the production Application layout.
3. Drag the **Review** button from the palette to the Custom Buttons section.
4. Create a 1-Column section and drag the ApplicationDataJSONPage from the palette onto the new section.
5. Click **Save**.
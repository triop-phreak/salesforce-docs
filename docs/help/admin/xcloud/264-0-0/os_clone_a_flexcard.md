---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c92c38eef32e07b44df905c5d6d183b91e91290a3893e0c8498e36e12859d13
title: Clone a Flexcard (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_clone_a_flexcard.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_clone_a_flexcard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5ec9e0210fe669bc4ca4eaea6351a8a274b950937fb418db73b62c40fe0a48d
description: For the managed package runtime, create an identical copy of a Flexcard with the Clone feature in the Flexcard Designer. Cloning an existing Flexcard creates a new Flexcard with a new Name, or Author, or both. The Name and Author must be unique.
products:
  - Omnistudio
release: "264"
---
# Clone a Flexcard (Managed Package)

For the managed package runtime, create an identical copy of a Flexcard with the Clone feature in the Flexcard Designer. Cloning an existing Flexcard creates a new Flexcard with a new Name, or Author, or both. The Name and Author must be unique.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note

To create a new version of a Flexcard with the same name and author, make minor modifications, and compare between versions, see [Create a New Version of a Flexcard (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_new_version_of_a_flexcard.htm&release=264.0.0&type=5 "For the managed package runtime, create a new version of a Flexcard in the Flexcard Designer when you want to make slight modifications to a current. Creating a version of a Flexcard makes an exact copy with a version number equal to the latest version number plus one. For example, if you already have two versions, the new version number will be 3.").

1. From the Flexcards tab, click a version of a Flexcard to open the Flexcard Designer.
2. Click **Clone** in the submenu.
3. If you're not changing the author, enter a new **Name**. Either the Name, or Author, or both must change.
4. If you're not changing the name, enter a new **Author**. Either the Name, or Author, or both must change.
5. (Optional) Update the following properties:
    
    - Update the **Theme** to Lightning (SLDS) or Newport.
    - Update the **Title** of the rendered component visible in the component lists in the Lightning App Builder and Community Builder.
    - If disabled, enable **Child Card** to embed it inside another Flexcard.
    - Update the **Description** that displays on the Flexcards tab.
6. Click **Clone**.
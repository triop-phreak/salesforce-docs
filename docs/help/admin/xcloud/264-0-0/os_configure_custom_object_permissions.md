---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c00eeee7a596d01c04d5f5d427753c3c4ccd34ca0726f903c20b823a49551be3
title: Configure Custom Object Permissions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_configure_custom_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_configure_custom_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f17fc762e8f70db9725660f3ee14c7236bc79a5c04b708d6ce52174fa958c354
description: For the managed package runtime, configure custom object permissions to ensure that your users see Vlocity Card Layouts on Experience sites. Give access to the necessary objects.
products:
  - Omnistudio
release: "264"
---
# Configure Custom Object Permissions (Managed Package)

For the managed package runtime, configure custom object permissions to ensure that your users see Vlocity Card Layouts on Experience sites. Give access to the necessary objects.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From Setup, type Users in the Quick Find box and click **Profiles**.
2. Find the profile for the users who will be accessing the community and click **Edit**.
3. Scroll to the Custom Object Permissions section.
4. Select **View All Records** for these objects: `Vlocity Actions`, `Vlocity Cards`, and `Vlocity UI Layouts`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note
    
    You can't change Custom Object Permissions for any of the default profiles. For these profiles, the checkboxes in this section are not selectable.
5. Select **Read**, **Create**, **Edit**, **Delete**, and **View All Records** for the `Vlocity UI Templates` object.
6. Scroll to the Field Level Security section, and click **View** next to the the `Vlocity UI Templates` object.
7. Click **Edit**, and ensure that **Read**is enabled for the `vlocity_cmt__Active__c` field.
8. Click **Save**.
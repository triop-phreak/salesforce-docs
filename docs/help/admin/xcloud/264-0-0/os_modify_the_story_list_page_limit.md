---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b955877f6f9e08ea666e4a230959716ac100a22518a3c0ad0be596256c7ab8c
title: Modify the Story List Page Limit (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_modify_the_story_list_page_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_modify_the_story_list_page_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 057d592b63a38ba39856909ce66077c664188357de75c2097e25fc856424c9cc
description: For the managed package runtime, set the number of records displayed on your Customer Story. When you add your Customer Story as a story-slds component, you can update the pageSize parameter from the default 10 to a different number. If the API returns no page limit, the Page Limit number set in Setup > Custom Settings > Story List Page Limit is used instead.
products:
  - Omnistudio
release: "264"
---
# Modify the Story List Page Limit (Managed Package)

For the managed package runtime, set the number of records displayed on your Customer Story. When you add your Customer Story as a story-slds component, you can update the **pageSize** parameter from the default 10 to a different number. If the API returns no page limit, the **Page Limit** number set in Setup > Custom Settings > Story List Page Limit is used instead.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. To update the default story-slds component page limit, perform the following tasks:
    
    1. In the Vlocity Cards home tab, open the story-slds component.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        Beginning with Vlocity Health and Insurance Summer '19, select Version 3 for an LWC enabled story-slds. For an Angular story-slds component, select Version 2.
    2. If active, from the Layout pane, unselect **Activate** to deactivate.
    3. In the **Data Source**, in the **Input Map** section, update the value of the **pageSize** parameter.
    4. Click **Activate**.
2. To update backup custom settings page limit, perform the following tasks:
    
    1. In your org, go to Setup > Custom Code > Custom Settings.
    2. Click **Manage** next to **Story List Page Limit**.
    3. Click **Edit** next to **Page Limit**.
    4. In the **Record Number Per Page** field, enter the maximum number of records to return for each story object.
    5. Click **Save**.
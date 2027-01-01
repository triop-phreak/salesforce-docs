---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32d1ee4390ec079c79dfe997e036844bbbface2885c24ce3f075e21fc50d948c
title: Access the ContextId of a Flexcard on an Experience Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_access_the_contextid_of_a_flexcard_on_an_experience_site_42057.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_access_the_contextid_of_a_flexcard_on_an_experience_site_42057.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39ce2766cb598f309e3ed86e64b5072fe00c65af9daa3523060ecf397c1b1534
description: Most Flexcards use a ContextId, represented by the {recordId} context variable in an Input Map, to retrieve data from an Apex Remote, Omnistudio Data Mapper, or Integration Procedure data source. For a Flexcard to use the {recordId} context variable on an Experience site, you must add and configure a RecordId property. Add this property to your Flexcard's configuration, then configure the property on the Experience page.
release: "264"
---
# Access the ContextId of a Flexcard on an Experience Site

Most Flexcards use a ContextId, represented by the `{recordId}` context variable in an Input Map, to retrieve data from an Apex Remote, Omnistudio Data Mapper, or Integration Procedure data source. For a Flexcard to use the `{recordId}` context variable on an Experience site, you must add and configure a RecordId property. Add this property to your Flexcard's configuration, then configure the property on the Experience page.

1. In the Flexcard Designer, select **Setup** to open the Setup panel.
2. Click **\+ Add New** next to **Exposed Attributes**, and enter the values for the following properties:
    
    - **Attribute**: Enter RecordId.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_important.png)
        
        Important
        
        From a Custom LWC or an Omniscript, reference the generated API name in kebab case, cf-record-id.
    - **Type**: Select **String**.
    - **Targets**: Select one or more page types for which this property is visible, such as **lightning\_\_RecordPage**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_note.png)
        
        Note
        
        To view the property in an Experience Builder site, select **lightningCommunity\_\_Default**.
    - **Label:** Enter the property label, such as Record ID.
    - **Value**: Enter {!recordId}.
3. Click **Save**.
4. **Activate** your Flexcard.
5. Add your Flexcard to your Experience site. See [Add a Flexcard to an Experience Cloud Page](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_flexcard_to_an_experience_page_25183.htm&release=264.0.0&type=5 "After creating and activating your Flexcard, publish the generated component to an Experience Cloud page from the Experience Builder.").
6. In the Experience Builder's properties panel, in the **RecordId** property field, enter {!recordId}.
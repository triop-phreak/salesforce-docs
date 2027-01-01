---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bcd979403f0f856074e8d23b52504cbc90b7a2781499472a7229657367ded3e8
title: Access the ContextId of a Flexcard on an Experience Site (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_access_the_contextid_of_a_flexcard_on_an_experience_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_access_the_contextid_of_a_flexcard_on_an_experience_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b9f2665f4d387261a79cdf2899d518fea03524845db86c22ded267cbcfa57b2
description: For the managed package runtime, on an Experience site, to view record data on a Flexcard that uses the {recordId} context variable in an Input Map to pass a ContextId to an Apex Remote, Omnistudio Data Mapper, or Integration Procedure data source, you must add and configure a recordId property. Add the recordId property in your Flexcard's configuration file, then configure the property on the Experience page.
products:
  - Omnistudio
release: "264"
---
# Access the ContextId of a Flexcard on an Experience Site (Managed Package)

For the managed package runtime, on an Experience site, to view record data on a Flexcard that uses the `{recordId}` context variable in an Input Map to pass a ContextId to an Apex Remote, Omnistudio Data Mapper, or Integration Procedure data source, you must add and configure a recordId property. Add the recordId property in your Flexcard's configuration file, then configure the property on the Experience page.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. From an active Flexcard in the Flexcard Designer, click the down arrow next to **Activate** in the submenu, and click **Publish Options**.
2. Under **Targets**, select the **Community Default** checkbox.
3. Click the **Editor** tab.
4. Inside the **targetConfig** tag, add a property tag with the **name** recordId and the **type** String.
    
    ```
    <targetConfig targets="lightningCommunity__Default">
      <property name="recordId" type="String" ></property>
    </targetConfig>
    ```
5. Add your Flexcard to your Experience site. See [Add a Flexcard to an Experience Page (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_flexcard_to_an_experience_page.htm&release=264.0.0&type=5 "For the managed package runtime, after creating and activating your Flexcard, publish the generated component to an Experience page from the Experience Builder.").
6. In the **recordId** property field, enter {!recordId}.
    
    ![LWC community page record Id](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lwc_component_community_page_recordid.png)
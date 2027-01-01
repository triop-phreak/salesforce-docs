---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e116a0d1ce5e7364dcb27e70276c1f745e58d30e7064f745ba255f2676df8935
title: Installing and Activating Vlocity Templates and Cards (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_installing_and_activating_vlocity_templates_and_cards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_installing_and_activating_vlocity_templates_and_cards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11262c1c7c62f3e3da42663f76fa13fd166a6f6e003868d8111c2ef3b5ecfe3b
description: For the managed package runtime, after you install the latest Vlocity package, you must install and activate the base templates and cards.
products:
  - Omnistudio
release: "264"
---
# Installing and Activating Vlocity Templates and Cards (Managed Package)

For the managed package runtime, after you install the latest Vlocity package, you must install and activate the base templates and cards.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The base templates, layouts, and cards are the base components used by the Vlocity Lightning Console. They serve as examples for custom components you might want to create.

1. Go to the Vlocity Templates tab and select **Install BaseUITemplates** from the picklist on the upper-right.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lexconsole_instalbaseuitemplates.png)
    
    1. Ensure that all items are selected and click **Next**.
    2. Click **Next** again and click **Done**.
    3. Click **Activate Now**.
        
        If a template with the same name is already activated, a warning is displayed that the existing template will be overwritten. You can clone or create a new version of the existing template or deselect the new template that has a warning. See [Cards Framework Versioning](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_versioning.htm&release=264.0.0&type=5 "For the managed package runtime, the Vlocity Cards Framework supports versioning for all components. The name, author, and version combination must be unique for each component of a given type (layout, card, or template) in an org.").
    4. Click **Next** and **Done**.
2. Go to the Vlocity Cards tab and select **Install BaseVlocityCards** from the picklist on the upper-right.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/lexconsoleinstallbasevlocitycards.png)
    
    1. Ensure that all items are selected and click **Next**.
    2. Click **Next** again and click **Done**.
    3. Click **Activate Now**.
        
        If a component with the same name is already activated, a warning is displayed that the existing object will be overwritten. You can clone or create a new version of the existing object or deselect the new object that has a warning. See [Cards Framework Versioning](https://help.salesforce.com/s/articleView?id=xcloud.os_cards_framework_versioning.htm&release=264.0.0&type=5 "For the managed package runtime, the Vlocity Cards Framework supports versioning for all components. The name, author, and version combination must be unique for each component of a given type (layout, card, or template) in an org.").
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
        
        Note
        
        If you use Vlocity Insurance or Vlocity Health, select the following:
        
        - **ins-product-rules-container (Author: Vlocity, Version: 2)**
        - **ins-product-rules-eligibility (Author: Vlocity, Version: 2)**
        - **ins-product-rules-requirements (Author: Vlocity, Version: 2)**
    4. Click **Next** and **Done**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f988458f66d69001d94004c50715f5b3c14021325794a95d5770938e57fac87
title: Apply a Theme to a Single Omniscript using Visualforce (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_apply_a_theme_to_a_single_omniscript_using_visualforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_apply_a_theme_to_a_single_omniscript_using_visualforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80e61dfde36710d063fbe26134849f096308856cc6dfdd5524b031167a7efb78
description: For the managed package runtime, before Vlocity Spring '19, make your style changes available in Omniscript's Preview mode using Visualforce.
products:
  - Omnistudio
release: "264"
---
# Apply a Theme to a Single Omniscript using Visualforce (Managed Package)

For the managed package runtime, before Vlocity Spring '19, make your style changes available in Omniscript's Preview mode using Visualforce.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. In Omniscript Designer, create or edit an Omniscript containing restyled elements.
2. Click **Preview**, then click **How to launch activated script**. The HOW TO LAUNCH dialog is displayed.
3. In the EMBEDDED section, click **Newport**, then click **Copy to Clipboard**.
4. In Salesforce, create a new Visualforce page and paste the copied code into it.
5. Exit the code and set the `strCSSFileList="[]"` and import the CSS file by adding the following line:
    
    ```
    <apex:stylesheet value="{!URLFOR($Resource.custom_nds, '/assets/styles/vlocity-newport-design-system.css')}"/>
    ```
6. Save your Visualforce page.
7. In Omniscript Designer, go to the Script Configuration section of your test Omniscript and, under **Visualforce Pages Available In Preview**, click **Add New Key/Value Pair**.
8. Set the key to the text you want to display in the drop-down list of players at the Preview window's top right. Set the value to the name of the Visualforce page that you created in the previous steps.
9. Verify that the page is listed in the drop-down list of players at the Preview window's top right.
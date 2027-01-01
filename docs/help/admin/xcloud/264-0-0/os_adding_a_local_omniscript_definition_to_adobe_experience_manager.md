---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1788f1143560d7abf24965ad7dfe46172a8c42143b13e6f6ac09a4b07dd3ca7c
title: Adding a Local Omniscript Definition to Adobe Experience Manager (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_adding_a_local_omniscript_definition_to_adobe_experience_manager.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_adding_a_local_omniscript_definition_to_adobe_experience_manager.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8141a2b9f78f33bd972d38a19e07241f56356330b99545a8c4272ae916766ec1
description: For the managed package runtime, to obtain a local definition of an Omniscript and store it in Adobe Experience Manager the Omniscript JSON must be saved and stored locally before being loaded into Adobe Experience Manager.
products:
  - Omnistudio
release: "264"
---
# Adding a Local Omniscript Definition to Adobe Experience Manager (Managed Package)

For the managed package runtime, to obtain a local definition of an Omniscript and store it in Adobe Experience Manager the Omniscript JSON must be saved and stored locally before being loaded into Adobe Experience Manager.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To obtain and store the local definition:

1. In Salesforce, switch to Salesforce Classic.
2. Open an Omniscript in the **Omniscript Designer**.
3. Click the page's URL and remove the relative path, leaving only the record id. For example, the highlighted text in this URL: `https://MyDomainName--c.vf.force.com/apex/example_namespace__omniscriptdesigner?id=a1L61000001e5TIEAY` would be removed, resulting in this URL: `https://MyDomainName--c.vf.force.com/a1L61000001e5TIEAY` .
4. Navigate to Omniscript record page by entering the new URL.
5. Click **Edit Layout**.
6. Add the Omniscript definition to the record page by clicking **Related Lists** in the Omniscript Layout editor, and dragging **Omniscript Definitions** into the **Related Lists** section, and click **Save**.
7. From the Omniscript record page, click the Omniscript definition listed under the Omniscript Definitions section.
8. From the Omniscript Compiled Definition Detail page, copy the JSON from the Content field. If the Content field is not available, add it by editing the page layout.
9. To add the JSON to your local computer create a file in a text editor with a JSON extension and paste in the copied content. The file name should be saved in the following format, replacing Type, SubType, and Language with your Omniscript's Type, SubType, and Language: `Type_SubType_Language.json` . The Type and SubType cannot include special characters or spaces.
10. To upload your Omniscript into Adobe Experience Manager:
    1. In AEM, navigate to your Assets page by clicking the home button in the upper-left corner, then click Assets.
    2. From the **Assets** page, click the folder titled oout, then click the folder title scripts.
    3. Click **Create** and add the JSON file. If the Omniscript already exists in AEM, update the file by clicking the existing JSON file, then click Add Rendition, and select your new Omniscript JSON file.
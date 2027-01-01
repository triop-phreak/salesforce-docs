---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f088abe963a5109afaa639ac842169904db879c9ed00a22c9f6cfb83e14c8086
title: Configuring Translation for the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_configuring_translation_for_the_vlocity_productdesigner_138421.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_translation_for_the_vlocity_productdesigner_138421.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce306af515494814af9ccce20ae6bf2d971d2b901b87eb31471082230100ad2c
description: You can configure the Product Designer to display object and field labels in languages other than English. You must manage the Commercial and Technical catalog in a single base language, such as English, Spanish, French, etc. Switching to another language for catalog administration is not supported.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configuring Translation for the Product Designer

You can configure the Product Designer to display object and field labels in languages other than English. You must manage the Commercial and Technical catalog in a single base language, such as English, Spanish, French, etc. Switching to another language for catalog administration is not supported.

You can translate the names and descriptions of catalog data to multiple languages for rendering in CPQ operations or eCommerce applications. Translation is supported by the Multilingual Product Catalog Feature.

For reference, see [Multi-language Support for Shared Catalog](https://help.salesforce.com/s/articleView?id=ind.comms_multi_language_support_for_shared_catalog.htm&language=en_US).

Use the following instructions to enable the translation of the Vlocity Product Designer for languages other than English. For every deployment or upgrade, follow these post-install steps for translation and upload the translated JSON file.

To revert changes from translation, run the **Install Default Vlocity Objects and Layouts** EPC job from the Vlocity CMT Administration page.

You can set any of the supported languages by setting the Catalog Administrator user profile locale to the base language selected for Catalog Administration. For more information, see [Setting Language Options](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_settings.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Whenever user info is changed, you must log out and log in again to see the changes. For example, if the language and locale are changed, you must log out and log in again to see the translated labels in the Vlocity Product Designer app.

The process for enabling translation is to navigate to the Vlocity Product Designer (Vlocity Product console) and open the Vlocity Attribute tab/record page. Create it if it’s not available. Then, get all objects from "Applicable Objects" and translate the value of each object according to the following steps:

1. Click Setup.
2. Search for **Rename Tabs and Labels** and open it. The Rename Tabs and Labels page appears.
3. Select the language, such as French, for which you want to translate the tab, then click Go.
4. In the Custom Tabs section, click the Edit button beside the tab you want to translate, for example, Vlocity Attribute Category. The Setup page appears.
    
    ![Rename Tabs and Labels page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/upc_renametabslabels.png)
5. Translate the **Singular** and **Plural** values, for example, Singular value = `*Vlocity Attribute Category`, Plural value = `**Vlocity Attribute Categories`.
    
    The plural label displays the name of the objects under the Applicable Objects tab within the Vlocity Attribute definition.
6. Click Save. The Object name is now changed to the selected language.
7. Repeat steps 4, 5, and 6 for all the objects on the Applicable Objects page for a Vlocity attribute record.
    
    ![Applicable Objects page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/upc_applicableobjects.png)
8. The tabs of the Vlocity Product Designer contain app strings. To get the Vlocity Product Designer app strings: Click Setup.
9. In the **Quick Find** field, type Translation workbench.
10. Under Translation workbench, click Export.
11. Click Export as STF and download the untranslated strings.
12. Click Setup again.
13. In the **Quick Find** field, type Translation workbench.
14. Under **Translation workbench**, click Import.
15. Click Choose File and upload the translation file.
16. To translate display names of sections and section elements in the Product2 Layout: Open the JSON file [NewProductConsoleTranslation.json](https://volt.my.salesforce.com/sfc/p/o0000000ikm8/a/3m0000005uin/wezxic95minsxn2trmc6nlb9lfngcavj6l5ksfjt0fq).
17. Update the entries starting with \*\* for the Names of Section Elements with the translated labels.
18. Update the entries starting with \*\* for the Names of UI Sections with the translated labels.
19. From the App Launcher, click Vlocity DataPacks.
20. Click the Installed tab.
21. From the Import From menu, click From File.
22. Import the updated NewProductConsoleTranslation.json file.
23. The Product2 Layout now has the translated names for the section elements and sections. To verify: From the App Launcher, click Vlocity Objects and Object Types. The Vlocity Objects and Object Types page appears.
24. Click Product2 Object.
25. Click the Layout Management tab.
26. To verify that object names have changed to the selected language: From the App Launcher, click Vlocity Product Designer.
27. From the Products tab, click Vlocity Attributes.
28. Open the existing record from the Vlocity attribute and verify the new and existing objects. The new labels appear for all the objects under Applicable Objects of a Vlocity Attribute record page.
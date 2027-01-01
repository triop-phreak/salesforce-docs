---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea11046c9cf13863e07f945c35e0faa355a2d7ad3a426e0ae667ee0548fb7e89
title: Translate Display Names of Sections and Section Elements in the Product2 Layout
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_translate_display_names_of_sections_and_section_elements_in_the_product2_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_translate_display_names_of_sections_and_section_elements_in_the_product2_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 761b6925e20bee096b6122b94045074d428fcb5a943a64869c66b62628211689
description: Translate display names of sections and section elements in the Product2 Layout.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Translate Display Names of Sections and Section Elements in the Product2 Layout

Translate display names of sections and section elements in the Product2 Layout.

1. Open the JSON file [NewProductConsoleTranslation.json](https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/newproductconsoletranslation.json).
2. Update the entries starting with \*\* for the Names of Section Elements with the translated labels.
3. Update the entries starting with \*\* for the Names of UI Sections with the translated labels.
4. From the App Launcher, click **Vlocity DataPacks**.
5. Click the **Installed** tab.
6. From the **Import From** menu, click **From File**.
7. Import the updated NewProductConsoleTranslation.json file.
    
    The Product2 Layout now has the translated names for the section elements and sections.
8. Verify the translated names.
    
    1. From the App Launcher, click **Vlocity Objects and Object Types**. The Vlocity Objects and Object Types page appears.
    2. Click **Product2 Object**.
    3. Click the Layout Management tab.
    
    To revert changes from translation, run the **Install Default Vlocity Objects and Layouts** EPC job from the Vlocity CMT Administration page.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73e8d631638de62fa189cc23e3382ed098885d6c08400053b27014a94f1f2a1f
title: Create the Main Font Resources for Omnistudio Document Generation Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_create_main_font_resources_foundation_docgen_summer22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_main_font_resources_foundation_docgen_summer22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ead329c72de3c29abc1d57b825f09a1228c01722971dec4cbb51a7119233be9
description: The font resources store the fonts your generated documents use.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create the Main Font Resources for Omnistudio Document Generation Summer '22

The font resources store the fonts your generated documents use.

1. From Setup, choose **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the Enter Apex Code dialog box.
    
    ```
    omnistudio.DocgenPostInstallClass.processDefaultFontFiles();
    ```
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.
7. From Setup, in the **Quick Find** box, enter static.
8. Click **Static Resources**.
9. From the View list, select **All**.
10. Click the letter **C**.
11. Verify that these fonts are present:
    
    - cs\_pdftron\_webfonts\_arimo
    - cs\_pdftron\_webfonts\_caladea
    - cs\_pdftron\_webfonts\_carlito
    - cs\_pdftron\_webfonts\_liberationserif
    - cs\_pdftron\_webfonts\_main
    - cs\_pdftron\_webfonts\_opensans
    - cs\_pdftron\_webfonts\_openwingdings
    - cs\_vlocity\_webfonts\_main
    
    You might have to click **more** at the bottom of the page to see all the fonts.
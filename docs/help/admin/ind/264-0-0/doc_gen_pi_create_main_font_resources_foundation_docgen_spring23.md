---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b386b85379a70c1a901d2f92aa8c74f36589228d52c53346caefb8bb0ede715b
title: Create the Main Font Resources for Omnistudio Document Generation Spring '23 and later releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_pi_create_main_font_resources_foundation_docgen_spring23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_pi_create_main_font_resources_foundation_docgen_spring23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfe129fb987554e26c48986446685e88f437943d88d43490a83b78f965d668b9
description: The font resources store the fonts your generated documents use.
products:
  - Omnistudio Document Generation
release: "264"
---
# Create the Main Font Resources for Omnistudio Document Generation Spring '23 and later releases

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
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e36c6228103e619e80b0c3692d115ebf19da3fedfcb006069757eec27d5ca135
title: Create the Main Font Resource for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_the_main_font_resource_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_the_main_font_resource_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56500b2be48a598b06fe7cf03e6f130d3f49871c89a05076287b4d66539e51b9
description: When you create PDF files from documents, you must set up the fonts for the conversion.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create the Main Font Resource for CME Spring '22

When you create PDF files from documents, you must set up the fonts for the conversion.

1. Click the quick access menu (Setup gear icon), and click **Developer Console**.
2. From the Debug menu, choose **Open Execute Anonymous Window**.
3. Paste the following statement into the Enter Apex Code dialog box:
    
    ```
    vlocity_cmt.CmPostInstallClass.preparePdfFontLibrary(false, null);
    ```
    
    vlocity\_cmt is a namespace, you must add the namespace of your org.
4. Select the entire statement.
5. Click **Execute Highlighted**.
6. Close the Developer Console.
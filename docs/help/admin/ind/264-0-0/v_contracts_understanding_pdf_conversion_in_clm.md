---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a30ac8907bcabb139c4bc9716971146fb37a040ba783c7270301b3d3f9aa7b0
title: Understanding PDF Conversion in CLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_understanding_pdf_conversion_in_clm.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_understanding_pdf_conversion_in_clm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77d5397a7c2488eb784f5335dd324a702206d37192ec0ee9cdfb4f46d10d577f
description: Starting with Summer '19, CLM converts generated files to .pdf format using conversion options based on the type of template. CLM uses the PDFGenerationSource custom setting to control what conversion option to use. Based on what you select and the template type you're using, this affects the availability of the documents that you can download and attach after generating documents.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Understanding PDF Conversion in CLM

Starting with Summer '19, CLM converts generated files to .pdf format using conversion options based on the type of template. CLM uses the PDFGenerationSource custom setting to control what conversion option to use. Based on what you select and the template type you're using, this affects the availability of the documents that you can download and attach after generating documents.

1. Vlocity Client-Side Converter
2. Salesforce PDF Rendering Service
3. Available Settings According to Template Type
4. Configure the PDF Conversion Custom Option

- **[Vlocity Client-Side Converter](https://help.salesforce.com/s/articleView?id=ind.v_contracts_vlocity_client_side_converter.htm&release=264.0.0&type=5)**  
    With Vlocity Client-Side Converter option, you can take advantage of using more fonts. You can use default fonts, and also install certain extended fonts and custom fonts. For details, see Fonts for Client-Side Document Generation in CLM.
- **[Salesforce PDF Rendering Service](https://help.salesforce.com/s/articleView?id=ind.v_contracts_salesforce_pdf_rendering_service.htm&release=264.0.0&type=5)**  
    CLM is required to use this option for Web templates run in non-batch mode and uses this option for these Web templates regardless of what you enter in the PDFGenerationSource custom setting. Salesforce PDF Rendering service has its limitations.
- **[Available Settings According to Template Type](https://help.salesforce.com/s/articleView?id=ind.v_contracts_available_settings_according_to_template_type.htm&release=264.0.0&type=5)**  
    The table lists the availability of Salesforce PDF Rendering Service and Vlocity Client-Side Converter settings for Web templates, Microsoft Word, and Microsoft PowerPoint based on template type.
- **[Configure the PDF Conversion Custom Option](https://help.salesforce.com/s/articleView?id=ind.v_contracts_configure_the_pdf_conversion_custom_option.htm&release=264.0.0&type=5)**  
    You can set the PDF Conversion option from the PDFGenerationSource custom setting. What you select and the template type you're using, affects the availability of the documents that you can download and attach after generating documents.
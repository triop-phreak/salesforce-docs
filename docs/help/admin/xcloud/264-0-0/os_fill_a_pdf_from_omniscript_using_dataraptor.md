---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03a67b984e1142aa4845423e44d5f3e198449a09aaa977c8e347e5e0110cda7f
title: Fill a PDF From Omniscript Using Omnistudio Data Mapper (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_fill_a_pdf_from_omniscript_using_dataraptor.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_fill_a_pdf_from_omniscript_using_dataraptor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87647d4aac9557be47e93853857304f42a91b945856629d9602ba026dc767ea6
description: For the managed package runtime, you can fill a PDF using elements from an Omniscript.
products:
  - Omnistudio
release: "264"
---
# Fill a PDF From Omniscript Using Omnistudio Data Mapper (Managed Package)

For the managed package runtime, you can fill a PDF using elements from an Omniscript.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

Required Items:

- Adobe Acrobat Pro
- An existing fillable form (either unsecured or you have the password)

PDF Requirements:

- PDF must be a Linearized PDF, Version 1.5 or above. You can save a PDF as Linearized Version 1.7 by clicking **Save as Other**, and then **Reduced Size PDF**, and then **Acrobat 10.0 and later**.
    
    ![image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/acrobat_reducefilesizedialog.png)
- Vlocity doesn’t support the List Box PDF Form field type (Multi-Select fields) in the PDF.
- The PDF Form Field Values for Radio Buttons and Dropdowns must be logically mappable. For example, a Radio Button on a PDF form can't have two options with the same name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)
    
    Note Firefox and Safari browsers can’t fill some fields without taking additional steps. To use Firefox and Safari, see [Configuring your browser to use the Adobe PDF plug-in](https://helpx.adobe.com/acrobat/kb/pdf-browser-plugin-configuration.html).
    
    Omniscript PDF generation supports only Latin-1 characters. For a full list of these characters, see page 997 of the [PDF Reference, Sixth Edition](https://ghostscript.com/%7Erobin/pdf_reference17.pdf).
- The PDF can be launched in a Firefox, Safari, or Chrome browser.

1. Prepare your PDF.
2. Upload the PDF to Salesforce as a Document.

What’s next: [Create an Omnistudio Data Mapper Interface to Map Omniscript Data to a PDF (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_interface_to_map_omniscript_data_to_a_pdf.htm&release=264.0.0&type=5 "For the managed package runtime, after you create the Omniscript and upload your PDF, you must create a Data Mapper to map the information from the Omniscript to the PDF.").

- **[Create an Omnistudio Data Mapper Interface to Map Omniscript Data to a PDF (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_interface_to_map_omniscript_data_to_a_pdf.htm&release=264.0.0&type=5)**  
    For the managed package runtime, after you create the Omniscript and upload your PDF, you must create a Data Mapper to map the information from the Omniscript to the PDF.
- **[Map Omniscript Fields to a PDF (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_map_omniscript_fields_to_a_pdf.htm&release=264.0.0&type=5)**  
    For the managed package runtime, populate a PDF with Omniscript data by mapping the Omniscript JSON data to the PDF.
- **[Add a PDF Action to an Omniscript (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_a_pdf_action_to_an_omniscript.htm&release=264.0.0&type=5)**  
    For the managed package runtime, populate a PDF with Omniscript data using the PDF Action.
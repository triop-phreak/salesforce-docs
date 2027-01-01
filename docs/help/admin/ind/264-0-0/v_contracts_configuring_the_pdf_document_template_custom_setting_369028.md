---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5388bb7240e61296bdb6c46d4e53332f1f74fc688f217b96ec1a36eaf658b0b
title: Configuring the PDF Document Template Custom Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_configuring_the_pdf_document_template_custom_setting_369028.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_configuring_the_pdf_document_template_custom_setting_369028.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b2d412cccbf9fce03765c5078310fe942990d3ff5fbc6f4c742cd24898b4fb4
description: The PDF Document Template custom setting controls the active template name for an object. This document provides Vlocity CLM with a template when a contract is created. You can create a PDF Document Template setting for any object from which you make contracts.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Configuring the PDF Document Template Custom Setting

The PDF Document Template custom setting controls the active template name for an object. This document provides Vlocity CLM with a template when a contract is created. You can create a PDF Document Template setting for any object from which you make contracts.

The PDF Document Template setting for opportunity, order, and quote is at the org level. However, the PDF Document Template setting for the Contract object is on the contract type.

Attention

This feature applies only to Web-based templates. For DOCX or PPTX templates, you can [customize the Generic Document Generation Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_customizing_the_generic_document_generation_omniscript.htm&release=264.0.0&type=5 "The Generic Document Generation Omniscript applies to JSON-based templates only. Read about each step and how Vlocity designed the Omniscript to work. You can clone and modify it as needed, and launch it from any page or from any record."). You can also customize the Omniscript for Web-based templates. However, if you want to use a simple setup with the Salesforce.com PDF rendering service, you can use this PDF Document Template custom setting for Web-based templates.

Vlocity CLM uses the Salesforce.com PDF rendering service to create PDF documents. This service has its limitations. For more information, see "[Visualforce PDF Rendering Considerations and Limitations](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_output_pdf_considerations.htm)," in the **Visualforce Developer Guide**.

To configure the PDF Document Template custom setting for opportunities, orders, and quotes:

1. From Setup, in the **Quick Find** box, enter Custom Settings.
2. Click **Custom Settings**.
3. Next to PDF Document Template, click **Manage**.
    
    ![The PDF Document Template page lists Order and Quote settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/configure_the_pdf_document.jpg)
4. To change an existing default:
    
    1. Next to the object name, click **Edit**.
    2. In **Document Template Name**, enter the default PDF template name.
    3. Click **Save**.
    
    ![The PDF Document Template Edit page, with Quote and Document Template Name fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/configure_the_pdf_document_1.jpg)
5. To add a new object:
    
    1. Click **New**.
    2. In **Name**, enter the object name.
    3. In **Document Template Name**, enter the default PDF template name for the object.
    4. Click **Save**.
    
    ![The PDF Document Template Edit page, with Opportunity and Document Template Name fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/configure_the_pdf_document_2.jpg)
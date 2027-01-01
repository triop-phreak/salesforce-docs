---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a5287791636cab93828cc3f0414862533ac7f363dc2897adc252c910de72e6e2
title: Generate a Single Client-Side Document
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_foundation_client_side_document_generation_omniscript_394281.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_client_side_document_generation_omniscript_394281.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4824070b56daecc3e1799546383ff1f544128b9cc4e9f73230a4d538b6cf2f2f
description: Single document generation is supported using the customizable fndSingleDocxLwc Omniscript. The Omniscript creates client-side documents from your Microsoft Word DOCX or Microsoft PowerPoint PPTX templates.
products:
  - Omnistudio Document Generation
release: "264"
---
# Generate a Single Client-Side Document

Single document generation is supported using the customizable fndSingleDocxLwc Omniscript. The Omniscript creates client-side documents from your Microsoft Word DOCX or Microsoft PowerPoint PPTX templates.

To make the Omniscript easily available to your sales reps, create a custom button.

You can also modify the Omniscript to meet your specific needs.

To get started generating single client-side document, follow these instructions:

- **[Customize the fndSingleDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.doc_gen_customize_fndsingledocxlwc_omniscript_394579.htm&release=264.0.0&type=5)**  
    You can customize the fndSingleDocxLwc Omniscript according to your requirements. In this example, customize the Omniscript to set a default template and hide the pick a template window during the document generation process.
- **[Step Properties for the fndSingleDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.doc_gen_omniscript_step_properties_394328.htm&release=264.0.0&type=5)**  
    This Omniscript consists of steps, which run sequentially when the Omniscript is invoked. Each step has properties that determine the action the step performs. If you want to change the steps, Salesforce recommends that you either create a new version or clone a copy of this Omniscript.
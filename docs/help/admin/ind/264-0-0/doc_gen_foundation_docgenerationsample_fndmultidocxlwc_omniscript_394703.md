---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bf2fb07223ab00a163fff3b4286f07e786b5938eeebfe0e7f5584be88e33f17
title: Generate Multiple Client-Side Documents
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/doc_gen_foundation_docgenerationsample_fndmultidocxlwc_omniscript_394703.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.doc_gen_foundation_docgenerationsample_fndmultidocxlwc_omniscript_394703.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2db60dbeff2fcdd5cad734d4651198cedffa038d8d1a661d378cc48efcfcc271
description: The fndmultiDocxLwc Omniscript supports the generation of documents from more than one document template at a time. It supports both Microsoft Word and Microsoft PowerPoint templates.
products:
  - Omnistudio Document Generation
release: "264"
---
# Generate Multiple Client-Side Documents

The fndmultiDocxLwc Omniscript supports the generation of documents from more than one document template at a time. It supports both Microsoft Word and Microsoft PowerPoint templates.

To make the Omniscript easily available to your sales reps, create a custom button. For more information, see [Create a Custom Generate Document Button](https://help.salesforce.com/s/articleView?id=ind.doc_gen_create_a_custom_generate_document_button_394436.htm&release=264.0.0&type=5 "Generate documents from any object such as a contract, order, quote, work order, or opportunity by integrating Omniscript into a custom button. This example uses the fndSingleDocxLwc Omniscript to generate single client-side documents from Microsoft Word .docx or Microsoft PowerPoint .pptx templates.")

You can also modify the Omniscript to meet your specific needs. To see an example of a modified document generation Omniscript, refer to [Customize the fndSingleDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.doc_gen_customize_fndsingledocxlwc_omniscript_394579.htm&release=264.0.0&type=5 "You can customize the fndSingleDocxLwc Omniscript according to your requirements. In this example, customize the Omniscript to set a default template and hide the pick a template window during the document generation process.")

To get started generating multiple client-side document, follow these instructions:

- **[Using the fndmultiDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.doc_gen_fndmultidocxlwc_omniscript_steps_394713.htm&release=264.0.0&type=5)**  
    You can use fndmultiDocxLwc Omniscript to generate documents from more than one document template at a time. The fndmultiDocxLwc Omniscript supports both Microsoft Word and Microsoft PowerPoint templates.
- **[Step Properties for the fndmultiDocxLwc Omniscript](https://help.salesforce.com/s/articleView?id=ind.doc_gen_fndmultidocxlwc_omniscript_structure_394764.htm&release=264.0.0&type=5)**  
    The fndmultiDocxLwc Omniscript contains of steps, which run sequentially when you invoke the Omniscript. Each step has properties that determine the action that the step performs. If you want to change the steps, Salesforce recommends that you either create a version or clone and rename a copy of the fndMultiDocxLwc Omniscript.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 074c454cf953de6dcb9f51c65fa682e4b7559a74bc3411ee82b6405d3484ef32
title: Provide Schema-Level Prompts to Guide Extraction in Document AI for Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cdp_2026_spring_config_prompt_document_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_spring_config_prompt_document_ai.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: faacfec190108f10f2b38d1fb3662df780cd92f9f703ab74d07e26e480787e3c
description: Achieve higher precision in your Document AI models by providing global instructions that apply to the entire document rather than to specific fields or tables. Set instructions to ignore specific sections or define a primary extraction language, ensuring your models handle complex documents with better context. These global instructions allow you to guide model behavior across the full scope of a document, making it easier to manage multi-language extractions and excluded content.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Provide Schema-Level Prompts to Guide Extraction in Document AI for Data 360

Achieve higher precision in your Document AI models by providing global instructions that apply to the entire document rather than to specific fields or tables. Set instructions to ignore specific sections or define a primary extraction language, ensuring your models handle complex documents with better context. These global instructions allow you to guide model behavior across the full scope of a document, making it easier to manage multi-language extractions and excluded content.

**Where:** This change applies to Data 360 in the Developer, Enterprise, Performance, and Unlimited editions.

**When:** This change is available starting in February 2026.

**How:** In Document AI, when you manually configure document schema, navigate to the dedicated **Schema** tab to specify your prompt. For example, enter a prompt such as “Ignore the part of the document marked in red” in the **Prompt (Optional)** field. Click **Test** to verify the behavior and select **Save**.

#### See Also

- [_Salesforce Help_: Create a Document Schema Configuration Without a Source Object](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_new_config_no_source.htm&language=en_US)
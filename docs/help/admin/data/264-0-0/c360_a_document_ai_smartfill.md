---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf49bd9b571d287e26b4d36b576f9068b1a88aa157e50806f84b6bf784325b4c
title: SmartFill for Document AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_document_ai_smartfill.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e573678bea2109dddad712df8a9f96838efea1703e5df365982b100bec22aa5
description: Use SmartFill to extract information from a file and automatically populate fields in a Salesforce record. Admins configure SmartFill for an object in Object Manager, without Apex code or a screen flow. Users can then run it from a record page and review the suggested values before applying them.
products:
  - Data 360
release: "264"
---
# SmartFill for Document AI

Use SmartFill to extract information from a file and automatically populate fields in a Salesforce record. Admins configure SmartFill for an object in Object Manager, without Apex code or a screen flow. Users can then run it from a record page and review the suggested values before applying them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Requirements

- [Turn on Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5) and [enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5) to use Document AI in Data 360.
- You need Data 360 licenses to use Document AI in Data 360. Document AI isn't available with Customer Data Platform licenses.

## How SmartFill Works

SmartFill has two parts: an object configuration that the admin creates, and an action that users run on individual records.

- **SmartFill configuration**: In Object Manager, the admin uploads a representative sample file. Document AI analyzes the file and suggests mappings between the document content and object fields.
- **Update a record**: The user clicks the **Edit with SmartFill** action, selects a file, and reviews the suggested field values before applying them to the record.

SmartFill runs only when a user starts it on a record. Each run processes one file for one record. Users review the suggested values before Salesforce saves the record. SmartFill doesn't update records in bulk or in the background.

## Key Benefits

- **No-code setup**: Document AI suggests field mappings from a sample file, so you don't build the mapping from scratch.
- **Validated updates**: Users review each suggested value next to the current field value before Salesforce saves the record.
- **Controlled extraction**: Add prompts to individual fields or to the entire extraction to control how Document AI formats and interprets values.
- **Broad file support**: Extract data from PDFs, images, Microsoft Office files, and text-based formats.
- **In-context updates**: Users run **Edit with SmartFill** directly from the record page, with no separate app or screen flow.

## Key Considerations

- SmartFill supports standard and custom objects. Configure each object separately in Object Manager.
- Each object has one SmartFill configuration.
- SmartFill doesn't support nested objects in field mappings.

## Extraction Prompts in SmartFill

Extraction prompts tell Document AI how to format or interpret extracted values. Add prompts when values need to match the format or conventions expected by your object fields.

- **Field extraction prompt**: Applies to one mapped field. For example, add "no hyphens or parentheses" to the Phone field to return phone numbers as digits only.
- **Global prompt**: Applies to every field in the extraction. For example, add "return all dates in YYYY-MM-DD format" to keep date values consistent.

## Example: Fill Contact Records from Resumes

A recruiting team at Acme Enterprises enters candidate details from resumes into Contact records. The Salesforce admin opens the Contact object in Object Manager and configures SmartFill using a sample resume.

Document AI suggests mappings for First Name, Last Name, Email, Phone, and LinkedIn URL, along with the values from the sample resume. The admin adds a field extraction prompt to the Phone field so that phone numbers are saved as digits only. After saving the configuration, the admin adds the **Edit with SmartFill** action to the contact record page in Lightning App Builder.

When a recruiter receives a new resume, they open a contact record, click **Edit with SmartFill**, and select the resume. The recruiter reviews the suggested values, keeps the current email address, and applies the other changes. The team sets up the process without Apex code or a screen flow.

## Supported File Types

SmartFill supports the file types and LLMs available for Document AI. For details, see [Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&release=264.0.0&type=5 "Document AI in Data 360 uses large language models (LLMs) to extract structured data from unstructured documents such as invoices, resumes, lab reports, and purchase orders.").

## Billing and Limits Considerations for SmartFill

Each SmartFill extraction counts towards Document AI usage. For more details, see [Billing Considerations for Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_billing_considerations.htm&release=264.0.0&type=5 "Document AI uses Data 360 to extract structured data from unstructured documents and Flex Credits to call generative AI. Use of Document AI impacts the consumption of credits in these usage types.") and [Data 360 Limits and Guidelines](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm&release=264.0.0&type=5 "Guidelines define best practice recommendations to optimize your adoption of Data 360 for best performance. Limits are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Since Data 360 is built to scale, some limits can be adjusted to meet your business needs. Work with your account executive to find a solution that meets your goals.").

- **[Set Up SmartFill for an Object](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill_setup.htm&release=264.0.0&type=5)**  
    Map object fields to fields in a sample document, and add the **Edit with SmartFill** action to the record page so users can update records from files.
- **[Update a Record with SmartFill](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill_update_record.htm&release=264.0.0&type=5)**  
    Use SmartFill to extract data from a file and suggest updates to mapped record fields. Review the suggested values before applying them to the record.

#### See Also

- [Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&release=264.0.0&type=5 "Document AI in Data 360 uses large language models (LLMs) to extract structured data from unstructured documents such as invoices, resumes, lab reports, and purchase orders.")
- [Update a Record with SmartFill](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill_update_record.htm&release=264.0.0&type=5 "Use SmartFill to extract data from a file and suggest updates to mapped record fields. Review the suggested values before applying them to the record.")
- [Billing Considerations for Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_billing_considerations.htm&release=264.0.0&type=5 "Document AI uses Data 360 to extract structured data from unstructured documents and Flex Credits to call generative AI. Use of Document AI impacts the consumption of credits in these usage types.")
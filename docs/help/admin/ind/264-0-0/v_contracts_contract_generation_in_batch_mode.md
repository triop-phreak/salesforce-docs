---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 503534e59d10d112cf74ae031dd271b77fc57ae37ee3a307ab409bb4737f6569
title: Contract Generation in Batch Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_contract_generation_in_batch_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_contract_generation_in_batch_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe4af2251623cabbc7f548a3d967ec46078d6a87326074b66ee5a2cdcaa40406
description: Contract generation can handle up to approximately 100 line items with good performance. To create documents with more than 100 line items, generate the contract in batch mode. Batch mode is available for object- or JSON-based Vlocity Web Templates, provided a Custom Section is used to fetch and format lines. This topic tells you how to create the custom Apex class and template required for batch generation, and how to batch-generate topics.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Contract Generation in Batch Mode

Contract generation can handle up to approximately 100 line items with good performance. To create documents with more than 100 line items, generate the contract in batch mode. Batch mode is available for object- or JSON-based Vlocity Web Templates, provided a Custom Section is used to fetch and format lines. This topic tells you how to create the custom Apex class and template required for batch generation, and how to batch-generate topics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)

Note

You cannot use batch mode with Microsoft Word or Microsoft PowerPoint templates.

## Writing a Custom Class for Batch Mode

To implement batch mode, you must define a custom Apex class that extends DocTemplateMappingAbstractClass. The class must implement the methods described below.

You can use the [Batch Generation example class](https://help.salesforce.com/s/articleView?id=ind.v_contracts_batch_generation_example_class.htm&release=264.0.0&type=5 "This Apex code illustrates a basic implementation of the methods required to support the batch generation of contracts with a large number of line items (more than 100).") to copy and paste as the basis for your custom class.

The class must include the following methods:

- `public override List<Object> getNextSet(String sectionName)`: Generates the HTML table content required in each contract document section. The repeatingMapList holds the HTML content for each line item. Add the tableEndTag at the end of the batch job for the last line item.
- `public override Boolean hasNextSet(String sectionName)`: Check whether current processing is required. The hasNextStep() method is executed before getNextSet(). To ensure that all records are processed, this method must return true when there are additional records and false when all records have been processed.
- `public override Integer getStartIndex()`: Returns the section sequence.
- `public override Integer getBatchDataCount(String sectionName)`: Returns the line item count.

## Generating a Contract from a Template Using Batch Mode

Generate contracts from a template more efficiently with batch mode.

1. On the Contract record detail page, on the Contract Documents Visualforce page, click Generate.
2. From the Select a Document Template picklist, select a contract document template that includes the custom section you defined above.
3. Click Start Batch Process. The contract is generated from the template.
4. To download the contract, click Download Word.
5. To check in the contract, click Check In.

- **[Creating a Custom Section in a Contract Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_creating_a_custom_section_in_a_contract_template.htm&release=264.0.0&type=5)**  
    To create a custom section in a contract template that you intend to generate using batch mode, edit the template using the Document Template Designer.
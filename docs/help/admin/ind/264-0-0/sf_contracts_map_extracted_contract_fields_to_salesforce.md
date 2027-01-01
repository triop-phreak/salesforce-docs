---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 611291b632dc40b28f68f2f75baff11431883be5cc4f57db2dd4e501f41da307
title: Limitations of Field Values Extraction Using Contracts AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_map_extracted_contract_fields_to_salesforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_map_extracted_contract_fields_to_salesforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9233dc9ce195266fbae60e54d9d6cf83c18159e2609ef07bb3d307871494ad09
description: This topic outlines the limitations of the Contracts Extraction feature, detailing various field types and their specific challenges. Each limitation requires specific manual adjustments after extraction to ensure data accuracy and integrity.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Limitations of Field Values Extraction Using Contracts AI

This topic outlines the limitations of the Contracts Extraction feature, detailing various field types and their specific challenges. Each limitation requires specific manual adjustments after extraction to ensure data accuracy and integrity.

## Composite Field

When you’re extracting and mapping fields from a document to contract fields in Salesforce:

- If you intend to map composite fields, you must create individual attributes in the persistence mapping for each subfield associated with the composite field. For example, for a composite field such as Billing Address, which consists of five subfields (Billing City, Billing Country, Billing Zip/Postal Code, Billing State/Province, and Billing Street), you must create an attribute for each of the subfields. Then, create a corresponding mapping with the relevant contract fields.
    
    ![Billing address, a composite field and its associated subfields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extractionlimitation_1.png)
- After the field values are extracted for each of the subfields, the results are available via an Extracted Values hyperlink. You must manually add the results under each of the subfields. For example, enter the billing city name in the Billing City field.After the field values are extracted for each of the subfields, the results are available via an Extracted Values hyperlink. You must manually add the results under each of the subfields. For example, enter the billing city name in the Billing City field.![The extracted results for the subfields appear together, separated by commas.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extractionlimitation_2.png)

## Formula Field

By default, the formula fields derive their value from a formula expression you define. The formula field updates whenever any of the source fields change. The rule applies to any field that uses a formula in the back end. After the contract extraction, you must review the extracted values and populate the field as per the formula defined in the document. For example, let’s say you’ve defined the Price Type based on the Billing Country, such as setting the Price Type to Special Price when the Billing Country is the USA. After extraction, you must manually enter the formula value.

## Picklist (Multi-Select) Field

The picklist (multi-select) field allows you to define multiple values for a field. After the contract extraction, you must review the extracted values and make appropriate selections based on the document. For example, let’s say you’ve defined multiple AddOn products such as gift cards, monthly plans, and memberships. Then, after extraction, you must select and move the items from the Available field to the Chosen field.

![The extracted results for the multi-select field are listed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extractionlimitation_3.png)

## Text Area (Rich) Field

The text area (rich) field allows you to enter formatted text, add images, and links. The contract extraction feature doesn’t retain the original text formatting from the document. You must reformat the content in the text area (rich) field before saving the content. For example, let’s say you’ve formatting within the product description field, such as bold and bullets. Then you must manually define the formatting after extraction.

![The extracted result from a Text Area (Rich) field doesn’t retain the formatting.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extractionlimitation_4.png)

## Percent Field

The percent field allows you to enter a percentage, for example, 22, and automatically adds the percent sign to the number. However, if the contract extraction feature extracts the percent and the percent sign, you can’t select the radio button. You must enter the percent number and the percent sign is automatically added.

## Currency Field

The currency field allows you to enter a dollar or other currency amount and automatically formats the field as a currency amount. However, if the contract extraction feature extracts the currency amount and the currency symbol, you can’t select the radio button. You must enter the currency number, and the currency symbol is automatically appended when you create a contract record based on the local currency set in your Salesforce org. In the extraction field, the currency symbol isn’t visible.

## Checkbox Field

The contract extraction feature automatically selects all checkboxes, so you must manually deselect the non-applicable checkboxes.

## Picklist Field

The contract extraction feature extracts the value from the document. However, if the extracted value doesn’t match the predefined picklist values, it doesn’t populate the field when you select the radio button. You must manually add the extracted value. For example, if the extracted payment method is Unified Payments Interface and the predefined list has only Credit Card, Debit Card, Cash, and UPI, you must enter the extracted value in the Payment Method field.

![The extracted result for a picklist field must be manually added.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extractionlimitation_5.png)
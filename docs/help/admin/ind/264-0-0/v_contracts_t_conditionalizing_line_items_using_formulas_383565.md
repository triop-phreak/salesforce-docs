---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 957d933f5c4fd862c090877fa10845eb95a462dc42900e426fd815d79d1859bb
title: Conditionalizing Line Items Using Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_conditionalizing_line_items_using_formulas_383565.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_conditionalizing_line_items_using_formulas_383565.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 398bbf46ebe1609dbfbbff8245fc2adf71c37122511310f446d95819eaf530c4
description: You can include line items in a repeating content section or an item section in a contract only if certain criteria are met. In JSON-based mapping document templates, you can use formulas to display or hide line items in a repeating content or in an item section.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Conditionalizing Line Items Using Formulas

You can include line items in a repeating content section or an item section in a contract only if certain criteria are met. In JSON-based mapping document templates, you can use formulas to display or hide line items in a repeating content or in an item section.

For example, you can create a grid that displays only network products and their prices, or only active contracts associated with an account. As another example, from a set of quote line items, you can display devices in one table and services in another. Use a formula to specify the individual repeatable item display.

Formulas use the Omnistudio Data Mapper formula syntax. For more information, see [Function Reference](https://help.salesforce.com/s/articleview?id=sf.os_function_reference_56716.htm&type=5).

For more information about repeating content sections, see [Creating a Repeating Content Section in the Document Template Designer](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_repeating_content_section_in_the_document_templatedesigner_382387.htm&release=264.0.0&type=5 "In a JSON-based mapping Vlocity Web Template, you can create the repeating content section. Use a repeating content section to display any type of repeating content. For example, you can use a repeating content section to display each line item in an order separately with its own formatting, its own unique attributes, and so on. Use the rich text editor to format the repeating content."). For more information about JSON-based mapping document templates, see [Understanding JSON-Based Mapping Contract Templates](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_understanding_json_based_mapping_contract_templates_383469.htm&release=264.0.0&type=5 "Tokens, also known as variables, defined in the document template sections or inherited from clauses, can be bound to Salesforce object fields or input JSON data. The data is merged into document template sections when the final contract document is generated.").

To conditionalize line items using formulas:

1. In the Document Template Designer, open a JSON-based mapping document template.
2. Create a repeating content section or an item section. For more information, see [Creating a Repeating Content Section in the Document Template Designer](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_a_repeating_content_section_in_the_document_templatedesigner_382387.htm&release=264.0.0&type=5 "In a JSON-based mapping Vlocity Web Template, you can create the repeating content section. Use a repeating content section to display any type of repeating content. For example, you can use a repeating content section to display each line item in an order separately with its own formatting, its own unique attributes, and so on. Use the rich text editor to format the repeating content.") or [Creating an Item Section in the Document Template Designer](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_creating_an_item_section_in_the_document_template_designer_382290.htm&release=264.0.0&type=5 "An item section in a Vlocity Web Template gets data from the contract line items. Item sections specify which columns from contract line items appear in the contract document. Item sections always appear in tables.").
3. Click **Row Display Condition**.
4. In the **Row Display Condition** area, enter the formula to use to determine whether the section is displayed or hidden.
    
    For example, to display a line item only if it is in the Mobile category, enter %%ProductFamily%% = 'Mobile'.
    
    ![The Row Display Condition area with the condition %%ProductFamily%% = 'Mobile'.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/salesforce_documenttemplatedesigner_rowdisplaycondition.jpg)
5. Click **Save Section**.
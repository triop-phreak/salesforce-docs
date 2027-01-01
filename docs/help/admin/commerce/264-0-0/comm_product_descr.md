---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84da1f30ebe7c1e47df13fe1dad06a8483a2c95fe07f8b8e6f9941d59ebf0d4e
title: Enhance Product Descriptions with Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_product_descr.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_product_descr.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2be4f3ac237d43de5b52c176eda3871ddc0bebfe08a99298af4a6ff15f644b9d
description: Generate product descriptions using Einstein Generative AI. Einstein uses your instructions to generate revised product descriptions for the selected product in your B2B or D2C store. Product descriptions support instructions in English only. You can generate descriptions in all languages in your B2B store. Then review the generated description and accept or reject the changes. You need the Einstein Generative AI license to use Einstein Generative AI. Any user can generate product descriptions with Einstein, but only the Salesforce admin can accept or reject recommendations. Contact your account executive for more information.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enhance Product Descriptions with Einstein

Generate product descriptions using Einstein Generative AI. Einstein uses your instructions to generate revised product descriptions for the selected product in your B2B or D2C store. Product descriptions support instructions in English only. You can generate descriptions in all languages in your B2B store. Then review the generated description and accept or reject the changes. You need the Einstein Generative AI license to use Einstein Generative AI. Any user can generate product descriptions with Einstein, but only the Salesforce admin can accept or reject recommendations. Contact your account executive for more information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note This tool uses generative AI, which is known to include inaccurate or harmful responses. Before using externally, review the output for accuracy and safety. You assume responsibility for the output when making business decisions.

1. Turn on Einstein generative AI in Setup.
2. In the navigation sidebar, select a store from the **Store** dropdown.
3. Select **Merchandising** | **Products**, and then select a product.
4. To add the Einstein Generative AI Recommendation panel:
    
    1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and then select **Edit Page**.
    2. Search for the Einstein Generative AI Recommendation component and drag it to the right side of the page.
    3. Activate and save your changes.
    
    On the Product record page, the current product description is provided in the Current field of the Einstein Generative AI Recommendation panel.
5. Add a product description if one is missing. 
    
    Default sample text appears.
6. From the Instructions field, add instructions or descriptive information. For example, target a specific audience or provide additional details on the product and its benefits (English only). 
    
    To change the default instruction text, from the Setup icon, select Edit Page and enter a new default instruction for the Einstein GPT Recommendations component.
7. Select **Translate to all languages** if data translations are set up for your organization.
8. To view the newly crafted product description in the Recommendation field, click **Create**. You can edit the text, accept it, or click **Create** to get a new suggestion.
9. To save the generated recommendation, click **Apply**.
    
    When you return to the Product Workspace, the product contains the newly accepted description.

This change applies to Lightning Experience in the Unlimited Edition with Commerce Einstein and the Einstein Generative AI for Commerce add-on. Einstein is available in Lightning Experience.

Einstein Generative AI for Commerce charges only for the activity you use. Learn how Commerce tracks your usage against your subscription allowance. For each Einstein feature, credit usage depends on the size of the request and the response from Einstein.

For Einstein product fields:

- The request size and response depends on the character length of the product field
- A request is sent for each selected product record

To learn more or get updates on your Commerce credit usage, contact your Salesforce account executive.

#### See Also

- [Einstein Generative AI Solutions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_solutions.htm&type=5&language=en_US)
- [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&type=5&language=en_US)
- [Enable Data Translation](https://help.salesforce.com/s/articleView?id=commerce.comm_enable_data_translation.htm&release=264.0.0&type=5 "When you enable data translation, you can translate the data stored in your B2B store product, category, and promotion fields. You can also enable data translation for custom text and URL fields on the product and category objects.")
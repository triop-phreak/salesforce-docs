---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29f0bd7588d44359411f00264d6140cfdc21f39f44c82d1398d98906432d841c
title: Write Product Descriptions with Einstein Generative AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_einstein_generate_product_description.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_einstein_generate_product_description.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 85632c969057ad74d0a97bdfae000206691045959acc2104c105dadc99aad9e3
description: Einstein generative AI uses your instructions to generate revised product descriptions. Product descriptions support instructions only in English but you can generate descriptions in all supported languages. Any user can generate product descriptions by using Einstein but only the Salesforce admin and Product Catalog Designer can accept or reject the recommendations.
products:
  - Revenue Cloud
release: "264"
---
# Write Product Descriptions with Einstein Generative AI

Einstein generative AI uses your instructions to generate revised product descriptions. Product descriptions support instructions only in English but you can generate descriptions in all supported languages. Any user can generate product descriptions by using Einstein but only the Salesforce admin and Product Catalog Designer can accept or reject the recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important This tool uses generative AI, which is known to include incorrect or harmful responses. Before using externally, review the output for accuracy and safety. You assume responsibility for the output when making business decisions.

## Set Up Einstein Generative AI in Product Discovery

Before you can generate product descriptions by using generative AI, enable Einstein in your org.

1. [Set Up Einstein generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).
2. In Setup, find and select **Product Discovery Settings**.
3. Turn on Generate Product Descriptions with Einstein AI.
4. Add the Einstein Generative AI Recommendation component to the product page layout, and then configure it.
    
    See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).
    
    1. Add a tab to the Product record page.
    2. Drag the **Einstein Generative AI Recommendation** component onto the new tab.
    3. To edit the properties of the component, click the **Einstein Generative AI Recommendation** component.
    4. Enter PCM as the app name.
    5. To add a default instruction text for your product description, enter your instructions in the Product Description Instructions field.
    6. Save your changes.

## Generate a Product Description

1. Open a product record page.
2. To generate a product description, go to the tab that has the Einstein Generative AI Recommendation component.
3. If the Current field is blank, enter a draft product description.
4. In Instructions, use the default instruction, or enter a new instruction for your product.
5. If data translations are set up for your organization, select **Translate to all languages**.
6. To generate a description, click **Create**.
    
    You can edit or accept the text, or regenerate a description.
7. To save and update the description for the product, click **Accept**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4825acfa14646639eb9b69454e55ea6506241ccc1abc570f921cbe444c002ad
title: Configure Product Discovery Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_product_discovery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_product_discovery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a7ea810e28e16e32f8e64b12d660db6806526e082653ba053412b4ed7327e2ea
description: Select the context definition, qualification procedure, and pricing procedure to populate the information that users see when they use Product Discovery. After you enable qualification and pricing procedures for Product Discovery, you can enable or disable them for the Product List, Product Details, or Product Bundle Details components.
products:
  - Revenue Cloud
release: "264"
---
# Configure Product Discovery Settings

Select the context definition, qualification procedure, and pricing procedure to populate the information that users see when they use Product Discovery. After you enable qualification and pricing procedures for Product Discovery, you can enable or disable them for the Product List, Product Details, or Product Bundle Details components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237939e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237939e62 ">To set up product discovery:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237939e62 ">
              <p>Customize Application system permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management Designer permission set</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d237939e102">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d237939e102 ">To set a default catalog:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d237939e102 ">Customize Application system permission</td>

          </tr>
        </tbody>
      </table>

Before you begin, complete these tasks.

- [Create a context definition](https://help.salesforce.com/s/articleView?id=ind.product_catalog_context_definitions_for_product_catalog_management.htm&release=264.0.0&type=5 "For qualification rules, context definitions pass product or product catagory data to your qualification rule procedures. The qualification procedure then evaluates the qualification of products or product categories and returns the qualification or disqualification results back to the context definition.").
- To run [qualification rules](https://help.salesforce.com/s/articleView?id=ind.product_catalog_qualification_rules.htm&release=264.0.0&type=5 "Use qualification rules to define the customer eligibility and availability for products, or product categories. Configure qualification rules using criteria such as location, account attributes, purchase history, and more.") to evaluate eligibility, create a qualification rule procedure.
- To use a pricing procedure to get list prices, make sure that Salesforce Pricing is enabled, and then [create a pricing procedure for Product Discovery](https://help.salesforce.com/s/articleView?id=ind.qocal_create_a_pricing_procedure_for_product_discovery.htm&release=264.0.0&type=5 "Use the Product Discovery Pricing Procedure template to create a pricing procedure that fits your company's needs. The Pricing Procedure is used to determine and populate pricing information for Product Discovery.").
- To use a custom flow to browse and add products from quote and order pages in Transaction Management, [create a custom flow](https://help.salesforce.com/s/articleView?id=ind.product_catalog_considerations_custom_flow_for_browsing_and_adding_products.htm&release=264.0.0&type=5 "To specify the information and options shown to your users during product discovery, override a preconfigured flow or use the Lightning App Builder to customize the experience.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_important.png)

Important The qualification procedure and pricing procedure for Product Discovery must use the context definition selected on the Product Discovery Settings page.

1. From Setup, in the Quick Find box, enter Product Discovery, and then select **Product Discovery Settings**.
2. For context definition, select **ProductDiscoveryContext** or the extended context definition.
3. To use a qualification procedure for Product Discovery, turn on Qualification Procedure, and then select the qualification procedure.
    
    Only procedures with Product Qualification as the Usage Type appear in the Select Qualification Procedure dropdown. Procedures with Product Category Qualification as the Usage Type aren’t supported. To qualify or disqualify product categories in Product Discovery, add category-level elements to a Product Qualification procedure.
4. To use a pricing procedure for Product Discovery, turn on Pricing Procedure, and then select the pricing procedure.
5. To use a custom flow to browse and add products from quote and order pages, in Select a Custom Flow for Browsing and Adding Products in Revenue Cloud, select the custom flow.
    
    The Select a Custom Flow for Browsing and Adding Products setting is available only when Transaction Management is available in your org.
6. To configure a default catalog for the product list page, select a default catalog.
7. Configure your search settings.
    1. To find products in catalogs of more than 4 million products, turn on Product Field Search.
        
        Use Product Field Search to search all text-indexed fields of the product object such as product name, description, product code, and custom product fields of type text.
    2. To use indexed product catalog data for product browse and search, turn on Use Indexed Data for Product Listing and Search.
        
        To find your products, you can also search for indexed product fields and attribute values in the catalog.
8. To help users find their products faster, turn on Guided Product Selection.
    
    Guided Product Selection uses dynamic forms that filter products in the catalog based on user responses.
9. To use Einstein AI to generate product descriptions, turn on Generate Product Descriptions with Einstein AI.

#### See Also

- [Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_context_definitions.htm&type=5&language=en_US)
- [Guided Product Selection](https://help.salesforce.com/s/articleView?id=ind.product_catalog_guided_product_selection.htm&release=264.0.0&type=5 "Close deals faster and smarter with Guided Product Selection. By using a series of targeted questions accessed through the Guide Me button on your product lists, you'll instantly uncover exactly what your customers need.")
- [Manage Qualification Rules for Products in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.product_catalog_qualification_rules.htm&release=264.0.0&type=5 "Use qualification rules to define the customer eligibility and availability for products, or product categories. Configure qualification rules using criteria such as location, account attributes, purchase history, and more.")
- [Search Options in Product Catalog Management](https://help.salesforce.com/s/articleView?id=ind.product_catalog_search_options_for_product_catalog_management.htm&release=264.0.0&type=5 "Product Catalog Management gives your sales reps three search options to quickly find the products in a catalog. They can choose the search option based on its search capabilities and the size of the product catalog.")
- [Write Product Descriptions with Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ind.product_catalog_einstein_generate_product_description.htm&release=264.0.0&type=5 "Einstein generative AI uses your instructions to generate revised product descriptions. Product descriptions support instructions only in English but you can generate descriptions in all supported languages. Any user can generate product descriptions by using Einstein but only the Salesforce admin and Product Catalog Designer can accept or reject the recommendations.")
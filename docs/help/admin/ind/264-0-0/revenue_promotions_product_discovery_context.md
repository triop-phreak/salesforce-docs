---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80fc9bed6dc1cd9624859f8acb7c12a95883bb57ace7bb032a5c4ee15a63cf76
title: Create a Promotion Mapping for Product Discovery and Map the Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_product_discovery_context.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_product_discovery_context.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e6b9145c6c188453fee1ff5649fe5032da72389313bed2fd5763ee443cba78e5
description: Add and map the Channel__c attribute so promotions show based on channels on the Browse Catalogs page.
products:
  - Revenue Cloud
release: "264"
---
# Create a Promotion Mapping for Product Discovery and Map the Field

Add and map the Channel\_\_c attribute so promotions show based on channels on the Browse Catalogs page.

## Add an Attribute

1. From Setup, find and select **Context Definitions**.
2. Click **Custom Definitions**.
3. Click your extended Product Discovery context definition.
    
    If you’re using the prebuilt context definition, [extend your ProductDiscoveryContext context definition](https://help.salesforce.com/s/articleView?id=ind.product_catalog_extend_productdiscoverycontext_context_definition.htm&type=5&language=en_US).
4. Click **Edit**.
5. Click **Next** until you reach the Edit Attributes page.
6. On the Edit Attributes page, add an attribute to the Account node.
    1. Click **Account**.
    2. For Name, enter Channel\_\_c.
    3. For Type, select **Input**.
    4. For Data Type, select **String**.
    5. Click **Next**.
7. On the Edit Attribute Tags page, click **Generate All Tags**, and then click **Retain and Regenerate**.
8. Save your changes.

## Map the Attribute

1. Open your extended Product Discovery context definition.
2. On the Map Data tab, click **Add Mapping**.
3. Enter a name and description for context mapping, and click **Next**.
4. Deselect options such that only Association is selected, and then click **Map**.
5. Click **Select Object**.
6. Click **Context Definition**.
7. Click **Proceed**.
8. Select your extended sales transaction context definition, and then click **Confirm**.
9. Map these nodes and attributes, and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col>
                <col>
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45471e267">Product Discovery Context</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45471e270">Sales Transaction Context</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d45471e267 d45471e270 ">Account Mapping</td>

                </tr>
                <tr class="">
                  <td data-label="Product Discovery Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e267 ">Account</td>

                  <td data-label="Sales Transaction Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e270 ">SalesTransaction</td>

                </tr>
                <tr class="">
                  <td data-label="Product Discovery Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e267 ">AccountId</td>

                  <td data-label="Sales Transaction Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e270 ">Account</td>

                </tr>
                <tr class="">
                  <td data-label="Product Discovery Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e267 ">CurrencyIsoCode</td>

                  <td data-label="Sales Transaction Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e270 ">CurrencyIsoCode</td>

                </tr>
                <tr class="">
                  <td data-label="Product Discovery Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e267 ">Channel__c</td>

                  <td data-label="Sales Transaction Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e270 ">ChannelId__c</td>

                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d45471e267 d45471e270 ">Category Mapping</td>

                </tr>
                <tr class="">
                  <td data-label="Product Discovery Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e267 ">Category</td>

                  <td data-label="Sales Transaction Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e270 ">SalesTransactionItem</td>

                </tr>
                <tr class="">
                  <td data-label="Product Discovery Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e267 ">CategoryId</td>

                  <td data-label="Sales Transaction Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e270 ">ProductCategory</td>

                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d45471e267 d45471e270 ">CategoryProduct Mapping</td>

                </tr>
                <tr class="">
                  <td data-label="Product Discovery Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e267 ">CategoryProduct</td>

                  <td data-label="Sales Transaction Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e270 ">SalesTransactionItem</td>

                </tr>
                <tr class="">
                  <td data-label="Product Discovery Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e267 ">ProductId</td>

                  <td data-label="Sales Transaction Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e270 ">Product</td>

                </tr>
                <tr class="">
                  <td data-label="Product Discovery Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e267 ">CategoryId</td>

                  <td data-label="Sales Transaction Context" class="slds-cell-wrap" style="vertical-align:top;" headers="d45471e270 ">ProductCategory</td>

                </tr>
              </tbody>
            </table>
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note See the prebuilt ProductDiscoveryPromoMapping for reference. It contains all mappings except for the channel mapping.
10. Click ![Back](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Back.png) to return to the context definition page.
11. Click ![Context Definitions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Context_Definitions.png) next to ProductDiscoveryMapping, and then select **Edit SObject Mapping**.
12. Select **Mark as Default**, and then click **Map**.
13. If you don’t see Account in the Connect Objects section, add it as a data source.
    1. Click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Edit.png).
    2. Click **Salesforce Objects**.
    3. Find and select **Account**.
    4. Click ![Add Object](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Add_Object.png).
    5. Click **Done**.
14. Map **Channel\_\_c** under Account in the context definition to **Engagement\_Channel\_Type\_\_c** | **Id** in the Account object.
15. Map **id** in context definition to **Id** in Account.
16. Save your changes.
17. Click ![Back](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/revenue_promotions/Back.png) to return to the context definition page.
18. Activate your context definition.
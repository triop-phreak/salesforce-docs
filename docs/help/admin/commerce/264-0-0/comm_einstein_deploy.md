---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97b391196c137330f70d43fe7f70bae3cac8522886e109644ebacee008076609
title: Enable Commerce Einstein
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_einstein_deploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_deploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef4e67cae865a85aa1d4bc291a06bed07426b641becf0e6c64f27cb7b8da0679
description: Commerce Einstein features personalize shopper experiences, increase merchandiser productivity, and improve conversion. Enable Commerce Einstein so that merchandisers can turn on storefront activity tracking, turn on semantic search, and configure Einstein recommendations. Commerce Einstein deployment can take up to 24 hours to complete.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Enable Commerce Einstein

Commerce Einstein features personalize shopper experiences, increase merchandiser productivity, and improve conversion. Enable Commerce Einstein so that merchandisers can turn on storefront activity tracking, turn on semantic search, and configure Einstein recommendations. Commerce Einstein deployment can take up to 24 hours to complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before you enable Commerce Einstein:

- Assign a catalog to your store.
- Assign categories to your products.
- In Einstein Recommendations, activate all the products that you want to use.
- Set your organization-wide sharing value for Product object default internal access to either **Public Read** or **Public Read/Write**.

1. In the navigation sidebar, select a store from the **Store** dropdown.
2. Select **Settings** | **Store**, and then select **Commerce Einstein**.
3. Turn on **Commerce Einstein**.
    
    The Status bar indicates that the deployment has started. When Commerce Einstein is processing the catalog and Einstein data, these errors can occur.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55572e125">Error Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55572e128">Resolution</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Error Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55572e125 ">Catalog error</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d55572e128 ">
                  <p>Confirm your store catalog assignment and product activation, and then
                    click <strong class="uicontrol">Reindex</strong>.</p>
                  <p style="margin-bottom:0;">If the issue persists, contact
                    Salesforce Customer Support.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Error Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d55572e125 ">Internal error</td>

                <td data-label="Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d55572e128 ">
                  <p>Reprocess the data by clicking <strong class="uicontrol">Reindex</strong>.</p>
                  <p style="margin-bottom:0;">If
                    the issue persists, contact Salesforce Customer Support.</p>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [What Is Commerce Einstein?](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_what_is.htm&release=264.0.0&type=5 "Commerce Einstein provides AI-powered merchandising tools to enhance the shopper experience.")
- [Reindex Commerce Einstein](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_manage_ce_index.htm&release=264.0.0&type=5 "Changes to your store’s product catalog are automatically sent to Commerce Einstein every 7 days, but you can manually reindex after making changes. Reindexing can take up to 24 hours to complete.")
- [Storefront Activity Tracking](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_activity_tracking_top.htm&release=264.0.0&type=5 "Storefront activity tracking captures browser-based, real-time customer activities on your storefront, unless settings are explicitly changed by the customer.")
- [Semantic Search](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_semantic_search_top.htm&release=264.0.0&type=5 "Semantic search improves search results by matching and returning items that are semantically related to a query.")
- [Einstein Recommendations Component (LWR) for D2C Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_einstein_component.htm&release=264.0.0&type=5 "The Einstein Recommendations component personalizes the shopping experience and reduces the manual effort required to drive product discovery on your storefront.")
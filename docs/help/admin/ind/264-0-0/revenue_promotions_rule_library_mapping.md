---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 248acb83c43a1100102894ec30be375d2da0953160ba5f2f4b1e95ef8e47fec5
title: Rule Library Mappings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/revenue_promotions_rule_library_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.revenue_promotions_rule_library_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3021f748379dab4d73376d58b831455ebe2b6768088045d6d765b88d55b1ec2f
description: Map these mapping names to the tags in the default SalesTransactionContext context definition.
products:
  - Revenue Cloud
release: "264"
---
# Rule Library Mappings

Map these mapping names to the tags in the default SalesTransactionContext context definition.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d155847e40">Mapping Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d155847e43">Sales Transaction Context Definition Tag</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d155847e46">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">productSellingModel</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">ProductSellingModel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">The product selling model.</td>

          </tr>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">contactId OR accountId</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">
              <p>For contactId, select BillToContact.</p>
              <p style="margin-bottom:0;">For accountId, select Account.</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">The contact or account ID for the transaction.</td>

          </tr>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">cartLineItemId</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">LineItem</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">The ID a transaction line item.</td>

          </tr>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">cartLineProductId</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">Product</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">The product associated with a line item.</td>

          </tr>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">currencyISOCode</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">CurrencyIsoCode</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">The transaction’s currency ISO code.</td>

          </tr>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">cartLineProductCategoryId</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">ProductCategory</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">The category of the product associated with the line item.</td>

          </tr>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">activityStartDate</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">StartDate</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">The date when the transaction is evaluated.</td>

          </tr>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">cartLineCouponCode</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">SalesTransactionItemCouponCode__std</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">The promotion’s coupon code.</td>

          </tr>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">shouldEvaluatePromotions</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">ShouldEvaluatePromotions__std</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">The promotion's evaluation and execution configuration.</td>

          </tr>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">productBundleRootId</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">RootItemProduct</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">The ID of the root product in a product bundle.</td>

          </tr>
          <tr class="">
            <td data-label="Mapping Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e40 ">engagementChannelId</td>

            <td data-label="Sales Transaction Context Definition Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e43 ">Channel__C</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d155847e46 ">
              <p>Optional. The channel on which the transaction occurs.</p>
              <p style="margin-bottom:0;">Use this only after
                you set up channels.</p>
              <p style="margin-bottom:0;">.</p>
            </td>

          </tr>
        </tbody>
      </table>
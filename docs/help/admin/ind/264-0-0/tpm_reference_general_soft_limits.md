---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a17f8ff3e4e17e35f37be572761e050c228aa8be87e937409bb1966f61c1e56b
title: General Soft Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_general_soft_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_general_soft_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aad2000e96d2b7b2720e89f2387c1df615308533e9fd78a12c1e81bad8b9d85b
description: See the general soft limits for Consumer Goods Cloud Trade Promotion Management. These soft limits aren’t related to a particular business process, but are required to define the framework.
products:
  - Consumer Goods
release: "264"
---
# General Soft Limits

See the general soft limits for Consumer Goods Cloud Trade Promotion Management. These soft limits aren’t related to a particular business process, but are required to define the framework.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

## Soft Limits for a Salesforce Org

| Technical Name | Dimension | Description | Soft Limit per org | Validated? | Comments |
| --- | --- | --- | --- | --- | --- |
| — | Sales orgs per Salesforce Org | The number of sales orgs that can be run in one Salesforce org. | 30 | No | Can have up to 30 sales orgs in one Salesforce org. |
| PromotionPushMaxQueuedCalculations | Maximum number of queued push processes per Salesforce org | The maximum number of push processes that can be queued per Salesforce org. | 25 | Yes | Up to 25 push processes can be queued for calculation at a time for a Salesforce org. If you exceed the limit, you receive an error message when you click the push button or a notification for automatic repushes. Reinitiate the push process. |

## General Soft Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d68882e144">Technical Name</th>
            <th class="slds-cell-wrap" scope="col" id="d68882e147">Dimension</th>
            <th class="slds-cell-wrap" scope="col" id="d68882e150">Description</th>
            <th class="slds-cell-wrap" scope="col" id="d68882e153">Soft Limit per org </th>
            <th class="slds-cell-wrap" scope="col" id="d68882e156">Validated?</th>
            <th class="slds-cell-wrap" scope="col" id="d68882e160">Comments</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">AccountLoaderMaxNumberOfAccounts</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Accounts per Account Plan Calculation</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of accounts that can be scheduled in an Account Plan,
              Promotion, Trade Calendar, or Metadata Wizard simultaneously.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">5,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">If more than 1,000 accounts exist, you can schedule another account plan
              calculation.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Accounts per Customer Set</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of accounts that can be included in a Customer
              Set.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">600</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">AccountLoaderMaxNumberOfCategories</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Product categories per Account Plan Calculation</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of product categories that can be handled in Account Plan
              calculation simultaneously.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">50</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">AssortmentGridMaxOperations</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Editability of records in Product Assortment</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of records that can be edited or added simultaneously in the
              products grid in product assortment.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">5,500</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">AssortmentGridMaxPapDeletion</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Deleting records in Product Assortment</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of records that can be deleted simultaneously in the products grid
              in product assortment.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">500</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">MaxNumberOfProductsPerAssortment</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Products per Product Assortment</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of products that can be assigned to a product
              assortment.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">10,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Although the specified limit is 10,000, you can’t assign more than 9,000 products in
                    the app.</div>
                </div>
              </div>

            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">MaxNumberManualProducts</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Manual products (included and excluded)</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of fixed (manual) products that can be added (included and
              excluded).</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">2,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">Indicates the overall number of products. Can have 900 included and 1,100 excluded
              products (in theory).<p>Applies to Trade Calendar, Promotions, and Account
                Plan.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">AccountProductListMaxNumberOfProducts</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Number of products in global Account Product List</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of products in global Account Product List.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">1,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">TimeDepAccProdListResponseMaxProds</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Number of products in time-dependent Account Product List</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of products in time-dependent Account Product Lists.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">10,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Maximum number of products that can be updated</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of products that can be updated simultaneously.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">60,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">Up to 60,000 products can be updated simultaneously.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">PromotionLoaderMaxNumberOfPromotions</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Promotions in the promotion scheduling end point</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of promotions that can be scheduled in the promotion scheduling
              endpoint simultaneously.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">1000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes *</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">Up to 1,000 promotions can be scheduled simultaneously in the promotion scheduling
              endpoint. If you’ve more than 1,000 promotions, schedule another promotion scheduling
              endpoint. </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">FundLoaderMaxNumberOfFunds</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Fund Scheduling</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of funds that can be scheduled for calculation in one
              request.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">200</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Batch Size Limit for claim import via Data Loader</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of claims that can be imported in a single batch via Data
              Loader.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">50</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">Up to 50 claims can be imported in a single batch via Data Loader (max batch size =
              50).</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">MaxHierarchySearchLevel</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Condition search in the product hierarchy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of levels in the product hierarchy that can be searched for a
              condition.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">10</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">MaxHierarchyAccountSearchLevel</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Condition search in the account (customer) hierarchy</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of levels in the account hierarchy (customer hierarchy) that can
              be searched for a condition.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">10</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">KpiSetMaxSearchRules</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Combination of condition search rules and relevant Read KPIs1 included in a KPI
              set</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of condition search rules combined with the relevant Read KPIs
              included in a KPI set.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">175</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">If this limit is exceeded, the system throws an error when you create a promotion
              that's associated with the KPI set.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Off-platform process tracing duration</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum time allowed in minutes for off-platform process tracing.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">60</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Number of active off-platform process traces</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of active2 off-platform process traces allowed.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">10</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e144">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e147">Number of contexts or objects per process trace</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e150">The maximum number of contexts or objects allowed per active process trace
              record.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e153">1</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e156">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e160">—</td>
          </tr>
        </tbody></table>

## General Soft Limits for a Sales Org

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th class="slds-cell-wrap" scope="col" id="d68882e604">Technical Name</th>
            <th class="slds-cell-wrap" scope="col" id="d68882e607">Dimension</th>
            <th class="slds-cell-wrap" scope="col" id="d68882e610">Description</th>
            <th class="slds-cell-wrap" scope="col" id="d68882e613">Soft Limit per org </th>
            <th class="slds-cell-wrap" scope="col" id="d68882e616">Validated?</th>
            <th class="slds-cell-wrap" scope="col" id="d68882e620">Comments</th>
          </tr></thead>
          <tbody><tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">
              <p>Accounts per Sales Org</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>Number of TPM-planning customers or accounts.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">1,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">Up to 1,000 accounts per sales org.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">
              <p>Promotion Templates per Sales Org</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The maximum number of promotion templates that can be added in a sales org.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">100</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">Up to 100 promotion templates per sales org.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">
              <p>Promotions per Sales Org</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The number of promotions per sales org per year.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">100,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">Up to 100,000 promotions per year.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">
              <p>AccountProductListMaxNumber-</p>
              <p>OfProducts</p>
            </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">
              <p>Products per Sales Org</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The maximum number of planning products that can be added to a sales org.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">50,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">Up to 50,000 planning products can be added to a sales org.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">
              <p>Condition Types such as prices, costs, and Off Invoice (OI)</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The number of external condition types that can be used to calculate Profit &amp; Loss
                (P&amp;L).</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">30</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">Up to 30 different external conditions are shown outside, and values interfaced for
              planning purposes.<p>The external conditions are: List prices (calculate Gross Sales Value
                (GSV)), List Costs and external OI or deferred conditions, and so on.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">Historic data</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The number of past years that can be stored.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">2 years</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">Historic data of up to the last 2 years and the current period are
              supported.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">Fund Types</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The number of different fund types.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">6</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">For example, 3 product-agnostic fund types, 2 category fund types and 1 brand fund
              type.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">
              <p>Customer Funds (Node)</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The number of Customer Nodes that have funds anchored to them.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">650</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">For example, number of funds per Kroger Atlanta. <p>Assumption: 600 Planning Accounts
                and additional 50 Planning Accounts exist that can represent other levels of the Customer
                Hierarchy where Funds can be anchored.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">
              <p>Product Agnostic Funds</p>
            </td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The number of Product Agnostic Funds.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">3,900</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">For example, if we have 6 Fund Types that are Product Agnostic, and there are 650
              Customer Nodes, then the Product Agnostic funds are 650*6 = 3900. Assumption: All Fund Types
              are Product Agnostic.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">Category Funds</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The number of Category Funds that can be added.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">19,500</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">For example, if we consider 15 Categories, 650 Customer Nodes, and 2 Fund Types,
              Category Funds (15*650*2) = 19,500.<p>Assumption: 2 Fund Types are Category Funds (anchored
                to a Category), and 15 Categories exist.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">Brand Funds</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The number of Brand Funds that can be added.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">19,500</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">For example, Brand Development Fund.<p>If 15 Categories and 2 key Brands or
                Categories exist, then Key Brands (15*2) = 30. 30 Brands * 650 Customer Nodes * 1 Fund Types
                (30*650*1) = 19,500.</p>
              <p>Assumption: 1 Fund Type is Brand.</p>
              <p>15 Categories and 2 key
                Brands exist per Category.</p>
            </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">OrgUnitAccountUserValidation</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">Org Unit</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">
              <p>The multiplying factor of the number of users and customers assigned to the org unit can’t
                exceed 4,800.</p>
            </td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">4,800</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">EventLogsTransferMaxLimit</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">Event Logs</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">The maximum number of event logs that can be transferred.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">1,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">
              <p>SegmentationMaxSegmentsPer-</p>
              <p>Org</p>
            </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">Segments per sales org</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">The maximum number of segmentation records that are allowed in a Salesforce
              org.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">15,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">
              <p>SegmentationMaxSegmentsPer-</p>
              <p>SalesOrg</p>
            </td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">Segmentation records per sales org</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">The maximum number of segmentation records allowed per sales org.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">2000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">Yes</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">—</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">Claims</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">The total number of claims per sales org per year.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">500,000</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">No</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">A maximum of 500,000 claims can be made per sales org per year.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">—</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">KPI subset in KPI set</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">The maximum number of expected KPI subsets per KPI set.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">30</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">Yes*</td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">The available project KPI sets have a maximum of 13 subsets. As the projects can’t
              restrict visible SPC KPIs per tactic template, a higher value is expected.</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" data-label="Technical Name" headers="d68882e604">CalendarYearMaxPeriods</td>
            <td class="slds-cell-wrap" data-label="Dimension" headers="d68882e607">The maximum number of periods in a calendar year within a custom calendar.</td>
            <td class="slds-cell-wrap" data-label="Description" headers="d68882e610">The maximum number of custom periods created in a calendar year within a custom
              calendar.</td>
            <td class="slds-cell-wrap" data-label="Soft Limit per org" headers="d68882e613">70</td>
            <td class="slds-cell-wrap" data-label="Validated?" headers="d68882e616">Yes </td>
            <td class="slds-cell-wrap" data-label="Comments" headers="d68882e620">Up to 70 custom periods can be created per calendar year within a custom
              calendar.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This limit is validated in the CG Cloud Processing Services.</div>
                </div>
              </div>
            </td>
          </tr>
        </tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note The \* denotes a hard limit whose value can’t be changed.
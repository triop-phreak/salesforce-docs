---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df80141e5e49e1fd3f85756cf39f4c7d5fb3cf4e4f6dd0d4a09764da9cceaa80
title: Main Objects in the Trade Promotion Management Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_admin_data_model_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_admin_data_model_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: add95fcfe0ffc30ff6b1137236f4f877d6fdd1586e1b265987fac9bbcf514918
description: Find the API names and descriptions of the main TPM objects, such as Advanced Promotions, Claims, Funds, and Tactics, that a Key Account Manager uses to budget, plan, and run promotions.
products:
  - Consumer Goods
release: "264"
---
# Main Objects in the Trade Promotion Management Data Model

Find the API names and descriptions of the main TPM objects, such as Advanced Promotions, Claims, Funds, and Tactics, that a Key Account Manager uses to budget, plan, and run promotions.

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

Use the objects in the Trade Promotion Management (TPM) data model to get a complete view of active promotions across all stages.

To increase sales of specific products, a Key Account Manager (KAM) can use TPM to budget, plan, and run promotions between a manufacturer and a retailer.

For a complete list of objects and fields in the data model, see the Consumer Goods Cloud [Object Reference](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_objects_retail_overview.htm) guide.

This table lists the main objects in the TPM data model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30440e85">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30440e88">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30440e91">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e85 ">Advanced Promotions</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e88 ">cgcloud__Promotion__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e91 ">Stores information on agreements between the manufacturer and the customer to
              increase the revenue and market share of products by using promotions. For example,
              a mega event or back-to-school promotions with tactics such as Temporary Price
              Reductions (TPR), coupons, or in-store displays.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e85 ">Claims</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e88 ">cgcloud__Payment__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e91 ">
              <p>Specifies the remuneration to customers for running promotion tactics.</p>
              <p>The
                possible claim types are:</p>
              <ul>
                <li>Deduction</li>
                <li>Credit Memo</li>
                <li>Check Request</li>
                <li>Invoice-Based</li>
              </ul>
              <p style="margin-bottom:0;">The claim type is set using the claim template that’s used to create
                claims.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e85 ">Customer Business Plan</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e88 ">cgcloud__Account_Plan__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e91 ">Stores data for an account and business year combination with one or more
              categories. The data for KPIs in the account plan can be entered or manually
              adjusted in the customer business plan.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e85 ">Funds</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e88 ">cgcloud__Fund__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e91 ">
              <p>The amount allocated for promotional activities.</p>
              <p>A fund can be created
                for:</p>
              <ul>
                <li>A customer</li>
                <li>A customer-category combination</li>
                <li>A customer-brand combination</li>
              </ul>
              <p style="margin-bottom:0;">By using these fund types, finance managers can create a variety of funds,
                each serving a distinct purpose in running promotions. A finance manager can also
                create funds with various customer- and product-anchor combinations.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e85 ">Master Data</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e88 ">
              <p>Account</p>
              <p>Product2</p>
              <p>User</p>
              <p>Sales</p>
              <p style="margin-bottom:0;">Organization</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e91 ">Stores data about accounts, products, users, and the sales org involved in
              promotional activities.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e85 ">Multi-Fund Transactions</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e88 ">cgcloud__Fund_Transaction_Header__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e91 ">
              <p>Transactions to create a fixed budget for promotions:</p>
              <ul>
                <li>Initial: Transaction to create funds. The transactions don’t need a source
                  fund but can have one or more target funds.</li>
                <li>Adjustment: Transaction to revoke funds from one or more source funds. These
                  transactions don’t need target funds. For example, adjustment transactions from
                  a customer-product fund.</li>
                <li>Transfer: Transaction to transfer funds from a source to one or more target
                  funds. For example, transfer of funds from NTO-Headquarters (HQ) to NTO-Atlanta
                  and NTO-Detroit.</li>
                <li>Drawback: Transaction to transfer funds from one or more source funds to a
                  target fund. For example, transfer of funds from NTO-Atlanta and NTO-Detroit to
                  NTO-Headquarters (HQ).</li>
              </ul>
              <p style="margin-bottom:0;">The type of transaction is determined based on the fund template selected during
                the creation of the transaction.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e85 ">Product Assortment</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e88 ">Assortment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e91 ">Stores information on products grouped for a specific purpose, such as
              eligibility for sale in a specific store. One assortment can have products from
              various product categories.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e85 ">Rate-Based Funding (RBF)</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e88 ">cgcloud__Rate_Based_Funding__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e91 ">
              <p>Stores details of flexible budget allocated for promotions that are customer-
                or product specific. The flexibility of fund value is based on the latest estimates.
              </p>
              <p>Latest estimates are actual values for the past weeks and planned values for
                the current and future weeks within the selected time frame.</p>
              <p>RBF can be
                based on: </p>
              <ul>
                <li>The volume of sales of a product (product cases shipped)</li>
                <li>A specific percentage of the revenue from a product.</li>
                <li>A fixed rate for a product or product group</li>
              </ul>
              <p style="margin-bottom:0;">An RBF inherits its characteristics, such as rate type or Key Performance
                Indicator (KPI) Sets, from the RBF template.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e85 ">Tactics</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e88 ">cgcloud__Tactic__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d30440e91 ">Stores information on promotional tasks carried out by retailers to increase
              sales. Tactics incur costs to manufacturers. For example, advertisement tactic or
              display tactic.</td>

          </tr>
        </tbody>
      </table>
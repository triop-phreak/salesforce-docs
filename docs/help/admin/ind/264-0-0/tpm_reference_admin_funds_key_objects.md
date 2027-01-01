---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c435e4256b5bf4707387bfa575d980f9208932c38ca6e7ec577f55ed54a78c5
title: Main Objects in Funds
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_admin_funds_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_funds_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4971aa92c66c8a3115bb2fe2388868d2efa38f21833b10dca902cd218d88b21e
description: Funds are budgets allocated for promotional activities. Expand your account, market, or brand by using the objects of Funds to manage and transfer promotional budgets.
products:
  - Consumer Goods
release: "264"
---
# Main Objects in Funds

Funds are budgets allocated for promotional activities. Expand your account, market, or brand by using the objects of Funds to manage and transfer promotional budgets.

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

The image shows the objects to manage funds.

![Objects under Funds](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/CG_TPM_DataModel7_Funds.png)

This table lists the main objects in Funds.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85184e83">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85184e86">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85184e89">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">Stores information about your customers. An account can be a retailer,
              distributor, wholesaler, or consumer.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">Claims</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">cgcloud__Payment__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">
              <p>Specifies the remuneration due to customers for running promotion tactics. The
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">Fund</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">cgcloud__Fund__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">
              <p>Stores the amount allocated for promotional activities. A fund can be created for:&nbsp;</p>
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">Fund Templates</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">cgcloud__Fund_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">Template to create varied types of funds. The template dictates the properties
              of a fund, such as currency, customer, or product anchor. A Fund Template links the
              funds to a tactic or promotion via the tactic template.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">KPI</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">cgcloud__KPI_Definition__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">Indicators to assess the performance of an account. KPI can be one monetary,
              volume, or percentage measure shown in account plan, advanced promotion, or claim.
              For example, actual volume, base volume, or target revenue.&nbsp; </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">KPI Sets</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">cgcloud__KPI_Set__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">
              <p>A list of individual KPIs.</p>
              <p>A KPI set is mapped to a business process by using
                business templates. For example, the list of KPIs shown in an account plan is
                based on the KPI set selected in the customer template. Similarly, for payments or
                funds, the KPI set is mapped to the payment template or fund template,
                respectively.</p>
              <p style="margin-bottom:0;">KPIs at a parent level are read-only and are the aggregations
                of all child KPIs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">Multi-Fund Transactions</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">cgcloud__Fund_Transaction_Header__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">Sales Org</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">
              <p>Business segments to structure your data and business processes by your
                organizational unit. For example, one sales org for the EMEA region and another
                sales org for the APAC region.</p>
              <p>Base business segmentation on geographical
                territories, product division, or account team.</p>
              <p style="margin-bottom:0;">Each business template is
                related to a sales org. Records created using the templates are available only for
                the related sales org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">Tactics</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">cgcloud__Tactic__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">Stores information on promotional tasks carried out by retailers to increase
              sales. Tactics incur cost to manufacturers. For example, advertisement tactic or
              display tactic.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">Transaction Rows</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">cgcloud__Fund_Transaction_Row__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">
              <p>Indicates the flow of money. </p>
              <p style="margin-bottom:0;">For each transaction, the system creates a
                debit transaction row and a credit transaction row.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e83 ">Transactions</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e86 ">cgcloud__Fund_Transaction__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85184e89 ">Transactions carried out for each fund. Transactions can be to initialize,
              adjust, or transfer funds for promotions.</td>

          </tr>
        </tbody>
      </table>
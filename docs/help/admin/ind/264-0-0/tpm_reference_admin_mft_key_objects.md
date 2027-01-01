---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3419b530287adc275213afbfe05a1cf980e3ce1fcb726209810d75a1424893c
title: Main Objects in Multi-Fund Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_admin_mft_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_mft_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c95348feefcb85727e74646413f8125f0e6893532ca7a1cc824fb18acf0b056
description: Use the multi-fund transaction objects to create and move funds allocated for promotions or payments.
products:
  - Consumer Goods
release: "264"
---
# Main Objects in Multi-Fund Transactions

Use the multi-fund transaction objects to create and move funds allocated for promotions or payments.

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

The image shows the objects to manage multi-fund transactions.

![Objects under MFT](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/CG_TPM_DataModel9_MultiFundTransactions.png)

The table lists all the objects in Multi-Fund Transactions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42661e83">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42661e86">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d42661e89">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e83 ">Fund</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e86 ">cgcloud__Fund__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e89 ">
              <p>The amount allocated for promotional activities. A fund can be created for:&nbsp;</p>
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e83 ">Fund Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e86 ">cgcloud__Fund_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e89 ">Template to create various types of funds. The template dictates the properties
              of a fund, such as currency, customer, or product anchor, and links funds to a
              tactic or promotion via the tactic template. A Fund Template links the funds to a
              tactic or promotion via the tactic template.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e83 ">MFT Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e86 ">cgcloud__Fund_Transaction_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e89 ">
              <p>Template to create transactions, such as: </p>
              <ul>
                <li>Initial</li>
                <li>Adjustment</li>
                <li>Transfer</li>
                <li>Drawback</li>
              </ul>
              <p style="margin-bottom:0;">The template dictates the characteristics of a multi-fund transaction, such as
                KPI set or anchor type.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e83 ">Multi-Fund Transactions</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e86 ">cgcloud__Fund_Transaction_Header__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e89 ">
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e83 ">Sales Org</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e86 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e89 ">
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e83 ">Transaction Rows</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e86 ">cgcloud__Fund_Transaction_Row__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e89 ">For each transaction, the system creates a debit transaction row and a credit
              transaction row.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e83 ">Transactions</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e86 ">cgcloud__Fund_Transaction__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d42661e89 ">Transactions carried out for each fund. Transactions can be to initialize,
              adjust, or transfer funds for promotions.</td>

          </tr>
        </tbody>
      </table>
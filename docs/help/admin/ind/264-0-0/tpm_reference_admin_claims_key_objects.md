---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a8920d3347c91a82567eaaf9c4d0bf5a997236a5b3c6778a88e91efbcf5e8dff
title: Main Objects in Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_admin_claims_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_claims_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a22ef0d4812d20555650b0c2e103391d61c0ab73feb87c8f5238487ab867aa5b
description: Claims represent the value retailers expect as compensation for tactics. To facilitate clearing of the payments within Trade Promotion Management(TPM), Claims integrates with Accounts Receivable (A/R) and Accounts Payable (A/P).
products:
  - Consumer Goods
release: "264"
---
# Main Objects in Claims

Claims represent the value retailers expect as compensation for tactics. To facilitate clearing of the payments within Trade Promotion Management(TPM), Claims integrates with Accounts Receivable (A/R) and Accounts Payable (A/P).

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

The image shows the objects to manage claims in TPM.

![Objects under Claims](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/CG_TPM_DataModel10_Claims.png)

This table lists the main objects in Claims.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84506e83">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84506e86">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d84506e89">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e83 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e86 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e89 ">
              <p style="margin-bottom:0;">Stores information about your customers. An account can be a retailer,
                distributor, wholesaler, or consumer.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e83 ">Approval</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e86 ">cgcloud__Approval_Code__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e89 ">Stores payment details for users to validate and approve the payment for
              tactics against the anchored funds. The approval is dictated by the approval
              attributes, such as user, and user’s approval code.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e83 ">Claim</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e86 ">cgcloud__Payment__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e89 ">
              <p>Specifies the remuneration given to customers for running promotion tactics.
                The possible claim types are:</p>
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e83 ">Claims Templates</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e86 ">cgcloud__Payment_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e89 ">Template to create claims and set the claim type that determines how the
              retailer is paid for promotions.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e83 ">Fund</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e86 ">cgcloud__Fund__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e89 ">
              <p>stores information about the amount allocated for promotional activities. A
                fund can be created for:&nbsp;</p>
              <ul>
                <li>A customer</li>
                <li>A customer-category combination</li>
                <li>A customer-brand combination</li>
              </ul>
              <p style="margin-bottom:0;">By using these fund types, finance managers can create a variety of funds,
                each serving a distinct purpose in the running of promotions. A finance manager
                can also create funds with various customer- and product-anchor
                combinations.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e83 ">KPI</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e86 ">cgcloud__KPI_Definition__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e89 ">Indicators to assess the performance of an account. KPI can be one monetary,
              volume, or percentage measure shown in account plan, advanced promotion, or claim.
              For example, actual volume, base volume, or target revenue.&nbsp; </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e83 ">KPI Sets</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e86 ">cgcloud__KPI_Set__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e89 ">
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e83 ">Sales Org</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e86 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e89 ">
              <p>Business segments to structure your data and business processes by your
                organizational unit. For example, one sales org for the EMEA region and another
                sales org for the APAC region.</p>
              <p>Base business segmentation on geographical
                territories, product division, or account team.</p>
              <p style="margin-bottom:0;">Each business template is
                related to a sales org. Records created using the templates are available only to
                the related sales org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e83 ">Tactics</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e86 ">cgcloud__Tactic__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d84506e89 ">
              <p>Stores information on promotional tasks carried out by retailers to increase
                sales. Tactics incur cost to manufacturers. For example, advertisement tactic or
                display tactic. </p>
              <p style="margin-bottom:0;">Claims can be reflected in the account P&amp;L only if Tactics
                exist, and without Tactics, analysis of the effectiveness of the promotions isn’t
                possible.</p>
            </td>

          </tr>
        </tbody>
      </table>
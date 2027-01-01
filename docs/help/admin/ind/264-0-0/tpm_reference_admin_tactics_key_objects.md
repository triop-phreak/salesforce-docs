---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0cef105a83310f74323864b8635dec1c2797707de380554e8678c8dba6413e3
title: Main Objects of Tactics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_admin_tactics_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_tactics_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7d6b434f64c1fc8ef15842b048a0a05197c443a4313649f9b5a168690f5634a
description: Use the Tactics objects to run promotions. Tactics are the tasks in a promotion, such as displays, advertisements, consumer price reductions, and allowances.
products:
  - Consumer Goods
release: "264"
---
# Main Objects of Tactics

Use the Tactics objects to run promotions. Tactics are the tasks in a promotion, such as displays, advertisements, consumer price reductions, and allowances.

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

A KAM can anchor a tactic to a promotion or child promotion. A tactic can be linked to one or more funds that pay for the tactic. A KAM can also include or exclude tactics in a promotion. Based on the included tactics, the system recalculates all KPI values for the promotion in the promotion summary sheet or Account Plan P&L.

The image shows the objects to manage tactics.

![Objects under Tactics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/CG_TPM_DataModel6_Tactics.png)

This table lists the main objects in Tactics.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41187e87">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41187e90">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d41187e93">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e87 ">Claims</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e90 ">cgcloud__Payment__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e93 ">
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e87 ">Funds</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e90 ">cgcloud__Fund__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e93 ">
              <p>Stores the details about the amount allocated for promotional activities. A
                fund can be created for:&nbsp;</p>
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e87 ">Promotion</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e90 ">cgcloud__Promotion__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e93 ">Stores information on agreements between the manufacturer and the customer to
              increase the revenue and market share of products by using promotions. For example,
              Temporary Price Reductions (TPR), coupons, or in-store displays.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e87 ">Sales Org</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e90 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e93 ">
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e87 ">Tactic</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e90 ">cgcloud__Tactic__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e93 ">
              <p>Stores information on promotional tasks carried out by retailers to increase
                sales. Tactics incur cost to manufacturers. For example, advertisement tactic or
                display tactic.</p>
              <p>Tactic types include:</p>
              <p>Display: Products placed in stores for
                higher consumer attention. Display tactic type can include references to jobs for
                field sales representatives. </p>
              <p style="margin-bottom:0;">Price Reduction: Percentage rebate or an
                absolute rebate within the tactic time frame.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e87 ">Tactic Templates</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e90 ">cgcloud__Tactic_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e93 ">Template to create a tactic. The tactics are anchored to promotions or funds by
              adding the tactic template to the related list of the promotion template or fund
              template. </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e87 ">Tactic Product Condition</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e90 ">cgcloud__Tactic_Product_Condition__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d41187e93 ">Conditions generated out of tactics at each product level based on a set
              configuration. These conditions are used in the promotion and the account
              plan.</td>

          </tr>
        </tbody>
      </table>
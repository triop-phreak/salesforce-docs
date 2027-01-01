---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b776d8672af3bea558bcd6aa1e72a578d75e93bfee0bee9a531dacfa9a56db5
title: Main Objects in Advanced Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_admin_advanced_promotions_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_advanced_promotions_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a8231d2929e093e63bc4be634ddbe2a832f052afe2e9a65b17ede1a6d479e24
description: Find the API names and descriptions of the core objects, such as Account, Tactic, KPI, and Promotion Templates, that support Advanced Promotions in the TPM data model.
products:
  - Consumer Goods
release: "264"
---
# Main Objects in Advanced Promotions

Find the API names and descriptions of the core objects, such as Account, Tactic, KPI, and Promotion Templates, that support Advanced Promotions in the TPM data model.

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

The image shows the objects to manage advanced promotions.

![Objects under Advanced Promotions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/CG_TPM_DataModel5_Promotions.png)

This table lists the main objects in Promotions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85070e83">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85070e86">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85070e89">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e83 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e86 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e89 ">Stores information about your customers. An account can be a retailer, distributor,
              wholesaler, or consumer.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e83 ">Attachments or Files</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e86 ">cgcloud__Promotion_Attachment__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e89 ">Stores additional information about an account.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e83 ">Customer Sets</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e86 ">cgcloud__Account_Set__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e89 ">Set of customers who perform similar activities, such as promotion, pricing, or
              activities. A customer set can be created manually, integrated through an external system,
              or added via segmentation rules.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e83 ">KPI</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e86 ">cgcloud__KPI_Definition__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e89 ">Indicators to assess the performance of an account. KPI can be a single monetary,
              volume, or % measure shown in account plan, advanced promotion, or claim. For example,
              actual volume, base volume, or target revenue.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e83 ">KPI Sets</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e86 ">cgcloud__KPI_Set__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e89 ">
              <p>A list of individual KPIs. </p>
              <p>A KPI set is mapped to a business process by using the
                business templates. For example, the list of KPIs shown in an account plan is based on the
                KPI set selected in the customer template. Similarly, for payments or funds, the KPI set is
                mapped to the payment template or fund template, respectively.</p>
              <p style="margin-bottom:0;">KPIs at a parent level
                are read-only and are the aggregations of all child KPIs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e83 ">Promotion Templates</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e86 ">cgcloud__Product_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e89 ">Template to create a promotion. Promotion Template determines the type of promotion
              your key account manager (KAM) wants to create. Before a KAM creates a promotion, a business
              admin creates the promotion template.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e83 ">Sales Org</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e86 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e89 ">
              <p>Business segments to structure your data and business processes by your organizational
                unit. For example, one sales org for the EMEA region and another sales org for the APAC
                region.</p>
              <p>Base business segmentation on geographical territories, product division, or
                account team.</p>
              <p style="margin-bottom:0;">Each business template is related to a sales org. Records created using
                the templates are available only for the related sales org.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e83 ">Sub-Accounts</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e86 ">cgcloud__Sub_Account__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e89 ">Subset of accounts whose KPIs add to the parent account KPIs in the account plan. For
              example, volume for supermarkets or hypermarkets.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e83 ">Tactic</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e86 ">cgcloud__Tactic__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d85070e89 ">Stores information on promotional tasks carried out by retailers to increase sales.
              Tactics incur cost to manufacturers. For example, advertisement tactic or display
              tactic.</td>

          </tr>
        </tbody>
      </table>
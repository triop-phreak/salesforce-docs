---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1e959112a9f44dce0f145813c045353cafba25b9160c6badfe77b84f3c8730b
title: Main Objects in Rate-Based Funding (RBF)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_admin_rbf_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_rbf_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37cf3d8def4f5dfc4a924bdf1b989500cceab843b473ebe623ca9f1e0aaea0e3
description: Use the RBF objects to create flexible budgets and facilitate a fair-share distribution of the trade budget to retailers.
products:
  - Consumer Goods
release: "264"
---
# Main Objects in Rate-Based Funding (RBF)

Use the RBF objects to create flexible budgets and facilitate a fair-share distribution of the trade budget to retailers.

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

The image shows the objects to manage RBFs.

![Objects under RBF](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/CG_TPM_DataModel8_RateBasedFunding.png)

This table lists the main objects in Rate-Based Funding.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119882e83">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119882e86">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d119882e89">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e83 ">Account</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e86 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e89 ">Stores information about your customers. An account can be a retailer,
              distributor, wholesaler, or consumer.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e83 ">Child RBFs</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e86 ">cgcloud__Parent_RBF__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e89 ">Child accounts that receive funds from a parent account. The parent RBF is set
              by using the Parent RBF field in the RBF object.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e83 ">Fund</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e86 ">cgcloud__Fund__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e89 ">
              <p>Stores information about the amount allocated for promotional activities. A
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e83 ">KPI</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e86 ">cgcloud__KPI_Definition__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e89 ">Indicators to assess the performance of an account. KPI can be one monetary,
              volume, or percentage measure shown in account plan, advanced promotion, or claim.
              For example, actual volume, base volume, or target revenue.&nbsp; </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e83 ">KPI Sets</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e86 ">cgcloud__KPI_Set__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e89 ">
              <p>A list of individual KPIs.</p>
              <p>A KPI set is mapped to a business process by using
                the business templates. For example, the list of KPIs shown in an account plan is
                based on the KPI set selected in the customer template. Similarly, for payments or
                funds, the KPI set is mapped to the payment template or fund template,
                respectively.</p>
              <p style="margin-bottom:0;">KPIs at a parent level are read-only and are the aggregations
                of all child KPIs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e83 ">Rate-Based Funding</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e86 ">cgcloud__Rate_Based_Funding__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e89 ">
              <p>Stores information about the flexible budget allocated for promotions that
                are customer- or product-specific. The flexibility of fund value is based on the
                latest estimates.</p>
              <p>Latest estimates are actual values for the past weeks and planned values for the
                current and future weeks within the selected time frame.</p>
              <p>RBFs can be based
                on:</p>
              <p>&nbsp;</p>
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e83 ">RBF Template</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e86 ">cgcloud__RBF_Template__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e89 ">Template to create a Rate-Based Funding (RBF). An RBF inherits its
              characteristics, such as rate type or Key Performance Indicator (KPI) Sets, from the
              RBF template.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e83 ">Sales Org</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e86 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d119882e89 ">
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
        </tbody>
      </table>
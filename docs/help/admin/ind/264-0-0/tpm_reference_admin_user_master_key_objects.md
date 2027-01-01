---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dba26a7f572491402d865f3d65515b8a266d5b09ba6c778b4ab48355f7065859
title: Main Objects in User and Substitution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_admin_user_master_key_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_admin_user_master_key_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e85ccff43695906e899b9f4657cd1ac83610fac1c4b582c55181f37f73d0404
description: Use the User and Substitution objects to store and manage substitutes for unavailable sales reps. The substitute performs key tasks for the reps’ accounts for specific periods.
products:
  - Consumer Goods
release: "264"
---
# Main Objects in User and Substitution

Use the User and Substitution objects to store and manage substitutes for unavailable sales reps. The substitute performs key tasks for the reps’ accounts for specific periods.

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

The image shows the objects to manage users or substitution.

![Objects under User or Substitution](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/CG_TPM_DataModel3_MasterDataUser.png)

The table lists the main objects in User and Substitution.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73739e83">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73739e86">API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d73739e89">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e83 ">KPI</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e86 ">cgcloud__KPI_Definition__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e89 ">Indicators to assess the performance of an account. KPI can be one monetary,
              volume, or percentage measure shown in account plan, advanced promotion, or claim.
              For example, actual volume, base volume, or target revenue.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e83 ">KPI Sets</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e86 ">cgcloud__KPI_Set__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e89 ">
              <p>A list of individual KPIs. </p>
              <p>A KPI set is mapped to a business process by
                using the business templates. For example, the list of KPIs shown in an account
                plan is based on the KPI set selected in the customer template. Similarly, for
                payments or funds, the KPI set is mapped to the payment template or fund template,
                respectively.</p>
              <p style="margin-bottom:0;">KPIs at a parent level are read-only and are the aggregations
                of all child KPIs.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e83 ">Sales Organization</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e86 ">cgcloud__Sales_Organization__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e89 ">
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
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e83 ">User</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e86 ">User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e89 ">Specific business roles assigned to a sales org. Users conduct retail and Trade
              Promotion Management(TPM) activities based on the defined role.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e83 ">User Settings</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e86 ">cgcloud__User_Setting__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e89 ">User settings related to the account or promotion view, working days, and KPI
              subset shown in the TPM org.</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e83 ">Views (User)</td>

            <td data-label="API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e86 ">cgcloud__User_View__c</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d73739e89 ">
              <p>Stores information on customized trade calendar and account P&amp;L views for
                users based on various filter criteria.</p>
              <p style="margin-bottom:0;">A Trade Calendar is a customizable view
                with events and promotions on a single screen providing the Key Account Manager
                (KAM) with a console to plan promotions. A trade calendar helps a KAM to identify
                gaps and opportunities, and monitor promotions.</p>
            </td>

          </tr>
        </tbody>
      </table>
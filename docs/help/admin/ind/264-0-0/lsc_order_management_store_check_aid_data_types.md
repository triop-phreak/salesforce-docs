---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81ea3172a9f677f7025ec7e62aac59ce3e3aa5d8bd51bde4f4ecc94fa3dfdb2d
title: Assessment Indicator Definition Data Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_aid_data_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_aid_data_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 23117857a77cfdaf8948adf24d3b7f15f931b5d16eb2b256613309d1fc29b96a
description: An Assessment Indicator Definition (AID) is a key performance indicator (KPI) that your field reps measure during a store check visit. Each AID has a data type that determines how reps enter values on their mobile device.
products:
  - Life Sciences
release: "264"
---
# Assessment Indicator Definition Data Types

An Assessment Indicator Definition (AID) is a key performance indicator (KPI) that your field reps measure during a store check visit. Each AID has a data type that determines how reps enter values on their mobile device.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143719e66">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143719e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e66 ">Text</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e69 ">Use for free-form notes, such as store manager comments. Reps
              enter values in a text field.</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e66 ">Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e69 ">Use for precise counts, such as a facing count of 8. Reps enter
              values using a numeric keypad.</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e66 ">Boolean</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e69 ">Use for yes or no checks, such as whether a display is compliant.
              Reps enter values using a toggle or checkbox.</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e66 ">Picklist</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e69 ">
              <p>Use for predefined options, such as a shelf level of eye, waist,
                or floor. Reps select a value from a dropdown list. When you create
                an AID with the Picklist data type, also create Assessment Indicator
                Defined Values (AIDVs) to define the available options.</p>
              <p>Each AIDV
                has a sequence number that controls the order options appearing
                in the dropdown. For example, a Shelf Level AID with the
                Picklist data type has three AIDVs.</p>
              <ul>
                <li>Eye Level (sequence: 1)</li>

                <li>Waist Level (sequence: 2)</li>

                <li>Floor Level (sequence: 3)</li>

              </ul>
              <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aidv.htm&amp;type=5&amp;language=en_US" target="_blank">Define Picklist Values for an
                  Assessment Indicator Definition</a>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e66 ">Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e69 ">Use for time-based tracking, such as a promotion end date. Reps
              enter values using a date picker.</td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e66 ">Currency</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d143719e69 ">Use for price tracking, such as an actual price of $4.99. Reps
              enter values using a currency input.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Life Sciences Cloud doesn’t support Assessment Indicator Definition with Percentage and Multi-Select picklist data types.
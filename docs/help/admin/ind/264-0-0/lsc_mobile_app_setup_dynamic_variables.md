---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37c23fef1b8f26bcdb3c49c35207c4b1d14909741b2ff21d6f07a7b4dd148314
title: Dynamic Variables for SOQL Filter Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_mobile_app_setup_dynamic_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_dynamic_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3843758e5c4992be72a8e77dad11ac75a5e49aeb18471b084cab9274868cb36
description: Use dynamic variables in the SOQL filter condition field to generate metadata filtering data customized to each user. Life Sciences Cloud replaces these variables at runtime with the appropriate user or territory values, enabling dedicated data access without hardcoding values.
products:
  - Life Sciences
release: "264"
---
# Dynamic Variables for SOQL Filter Conditions

Use dynamic variables in the SOQL filter condition field to generate metadata filtering data customized to each user. Life Sciences Cloud replaces these variables at runtime with the appropriate user or territory values, enabling dedicated data access without hardcoding values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Here's the list of all the supported dynamic variables.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254457e73">Dynamic Variable</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254457e76">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254457e79">Where to Use</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d254457e82">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Dynamic Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e73 ">{USER.ID}</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e76 ">Downloads data using the user ID. The variable is replaced by the logged-in
              user’s ID dynamically.</td>

            <td data-label="Where to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e79 ">Any object</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e82 ">CreatedById = ‘{USER.ID}’</td>

          </tr>
          <tr class="">
            <td data-label="Dynamic Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e73 ">{USER.TERRITORYID}</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e76 ">Downloads data using territory ID. The variable is replaced by the user’s
              territory ID dynamically.</td>

            <td data-label="Where to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e79 ">Any object</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e82 ">Territory2Id = ‘{USER.TERRITORYID}’</td>

          </tr>
          <tr class="">
            <td data-label="Dynamic Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e73 ">{OT2A.OBJ.IDS}</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e76 ">Downloads accounts based on territory. The mobile app first downloads Object
              Territory to OT2A records, then retrieves only the account IDs shared with the
              user’s territory.</td>

            <td data-label="Where to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e79 ">Account object only</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e82 ">AccountId IN ({OT2A.OBJ.IDS})</td>

          </tr>
          <tr class="">
            <td data-label="Dynamic Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e73 ">{Account.IDS}</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e76 ">
              <p>Ensures that related records are downloaded only for accounts already present in
                the mobile app. Use it as a combination as {Account.IDS} AND {OT2A.OBJ.IDS} for
                territory-based data access.</p>
              <p style="margin-bottom:0;">Using them together guarantees that related objects are downloaded correctly,
                specifically ensuring that related entity downloads are limited to accounts
                already present on the mobile device. They can also be used independently based on
                the specific data synchronization requirements.</p>
            </td>

            <td data-label="Where to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e79 ">Any object related to accounts</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e82 ">
              <p style="margin-bottom:0;">Account IN ({ACCOUNT.IDS})</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Dynamic Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e73 ">{STI.OBJ.IDS}</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e76 ">Makes sure the mobile app downloads the device sync transaction records to
              resolve offline unique IDs.</td>

            <td data-label="Where to Use" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e79 ">DeviceSyncTransactionRecord object only</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d254457e82 ">OperationType = 'insert' AND OfflineUniqueIdentifier IN ({STI.OBJ.IDS})</td>

          </tr>
        </tbody>
      </table>
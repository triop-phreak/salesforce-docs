---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 811ec85e289df312d9118acb4cb789c11e5620a7c9e5e47218331a1ffb99561d
title: Update Lifecycle Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_update_lifecycle_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_update_lifecycle_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a4b2fa164d1296db3a5f430bf28f9cfcfa022211d9b0c929a53a0ddfe2a3d54
description: This job populates the LifecycleStatus__c field in versioned entities (Product2, ObjectType, and Picklist).
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Update Lifecycle Status

This job populates the `LifecycleStatus__c` field in versioned entities (Product2, ObjectType, and Picklist).

Lifecycle Status field shows all active picklist-only values for `LifecycleStatus__c` for a versioned entity. The Amendment Pending status is a transient state during the amend process and isn't available in the Lifecycle Status list of states.

When the `LifeycleStatus__c` of a record isn't set to Released, this job sets the new value to what is passed in to the **LifecycleStatus** parameter. When the `LifecycleStatus__c` field of a record is Released, this job doesn't update the field.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d400300e55">
              <p style="margin-bottom:0;">Applies to</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d400300e61">
              <p style="margin-bottom:0;">CME Summer '21 or later
                releases.</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d400300e55 ">
              <p style="margin-bottom:0;">Apex Name</p>
            </td>

            <td data-label="CME Summer '21 or later releases." class="slds-cell-wrap" style="vertical-align:top;" headers="d400300e61 ">
              <p style="margin-bottom:0;">UpdateLifecycleStatusBatchJob</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d400300e55 ">
              <p style="margin-bottom:0;">Where to Run this Job</p>
            </td>

            <td data-label="CME Summer '21 or later releases." class="slds-cell-wrap" style="vertical-align:top;" headers="d400300e61 ">
              <p style="margin-bottom:0;">Upgrade Jobs link on the CMT Administration tab.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d400300e55 ">
              <p style="margin-bottom:0;">Risks of Running this
                Job</p>
            </td>

            <td data-label="CME Summer '21 or later releases." class="slds-cell-wrap" style="vertical-align:top;" headers="d400300e61 ">
              <p style="margin-bottom:0;">No risk</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d400300e55 ">
              <p style="margin-bottom:0;">When Not to Run this
                Job</p>
            </td>

            <td data-label="CME Summer '21 or later releases." class="slds-cell-wrap" style="vertical-align:top;" headers="d400300e61 ">
              <p style="margin-bottom:0;">This job is not available when Versioning is enabled. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d400300e55 ">
              <p style="margin-bottom:0;">When to Run this Job</p>
            </td>

            <td data-label="CME Summer '21 or later releases." class="slds-cell-wrap" style="vertical-align:top;" headers="d400300e61 ">
              <p style="margin-bottom:0;">Before enabling <strong class="uicontrol">Versioning</strong> in Vlocity CMT
                Administration &gt; Enable Features. </p>
            </td>

          </tr>
        </tbody>
      </table>
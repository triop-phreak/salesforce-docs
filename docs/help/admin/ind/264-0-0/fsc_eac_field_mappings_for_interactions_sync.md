---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32a6d5956281c25676a7972be8bbbbbdcf65b51f5a86aaf89cdc37c3f5f207d1
title: Field Mappings for Interactions Sync
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_eac_field_mappings_for_interactions_sync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_eac_field_mappings_for_interactions_sync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f253f610c99617fbde3fa0d45848bb5a5cab1db460ad3111adb24b0aae25ac59
description: When you use Einstein Activity Capture to sync interactions, fields from the connected Microsoft or Google account are mapped to fields in your Salesforce interactions.
products:
  - Financial Services
release: "264"
---
# Field Mappings for Interactions Sync

When you use Einstein Activity Capture to sync interactions, fields from the connected Microsoft or Google account are mapped to fields in your Salesforce interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where <span>Financial Services Cloud</span> and Einstein Activity Capture are enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d248623e66">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d248623e69">Salesforce Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d248623e72">Connected Account Field</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="8" style="vertical-align:top;" headers="d248623e66 ">Interaction</td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Name</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">Subject</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Account</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">No label</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Start Time</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">ActivityDateTime</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">End Time</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">EndDateTime</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Interaction Type</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">No label</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Location</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">No label</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Related Record</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">No label</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Description</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">Description</td>

        </tr>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d248623e66 ">Interaction Attendee</td>

          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Attendee Type</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">No label</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Individual</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">No label</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">User</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d248623e72 ">
            <p>Email ID</p>
            <p style="margin-bottom:0;">To map the required or optional attendee to a Salesforce user
              or contact. If no mapping is available, only the email ID details are synced.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Contact</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Email ID</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Attendee Response</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">Response</td>

        </tr>
        <tr class="">
          <td data-label="Salesforce Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e69 ">Organizer</td>

          <td data-label="Connected Account Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d248623e72 ">No label</td>

        </tr>
      </tbody>
    </table>
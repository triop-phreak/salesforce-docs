---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5222ed9ea257ac378a79045aa8e6516854851d7befc8e6ab7b9164f62d8f31d
title: Guidelines on Care Gap Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_care_gap_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_care_gap_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf828e1d2dcf1429c4def7801325fe4ee65f17596d722b51fb6c3bd8b5d63878
description: Care gaps are critical healthcare data that determine the timeliness and quality of care a patient receives. To ensure data reliability, Health Cloud restricts updates to certain fields in care gap records depending on the record origin type.
products:
  - Health
release: "264"
---
# Guidelines on Care Gap Updates

Care gaps are critical healthcare data that determine the timeliness and quality of care a patient receives. To ensure data reliability, Health Cloud restricts updates to certain fields in care gap records depending on the record origin type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Whether a care gap is calculated, imported, or manually created, you can’t update the Record Origin Type field after the record is created. The record origin type determines the actions you can perform on other fields.

Consult this table to understand which actions you can perform on the Measure Evaluation Status and Status Reason fields for each record origin type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70370e72">Record Origin Type </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70370e75">Measure Evaluation Status </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70370e78">Status Reason</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Record Origin Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70370e72 ">Calculated</td>

          <td data-label="Measure Evaluation Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d70370e75 ">
            <p>You can’t update manual type statuses to evaluation type statuses.</p>
            <p style="margin-bottom:0;">If status is
              <strong class="uicontrol">Evaluating</strong>, updates are restricted in the Care Gap interface but
              enabled in record pages.
            </p>
          </td>

          <td data-label="Status Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d70370e78 ">Required for manual type statuses.</td>

        </tr>
        <tr class="">
          <td data-label="Record Origin Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70370e72 ">Imported</td>

          <td data-label="Measure Evaluation Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d70370e75 ">Only manual type statuses are possible values.</td>

          <td data-label="Status Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d70370e78 ">Required for manual type statuses.</td>

        </tr>
        <tr class="">
          <td data-label="Record Origin Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d70370e72 ">Manually Created</td>

          <td data-label="Measure Evaluation Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d70370e75 ">Only manual type statuses are possible values.</td>

          <td data-label="Status Reason" class="slds-cell-wrap" style="vertical-align:top;" headers="d70370e78 ">Required for manual type statuses.</td>

        </tr>
      </tbody>
    </table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a2cd5023dba1c49edf9e174fb36b0967ea9879aa921c50cc80411b37c7d97ae
title: Update the Status of a Manual Verification Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_pharmacy_benefits_verification_update_verification_request_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_pharmacy_benefits_verification_update_verification_request_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc876cc073e6a191269550d71253d8f97706bcaece4351199723ff7fa3555ae7
description: You can mark the status of a manual verification request as Pending, Completed, Error, or Partial, depending on the business use case.
products:
  - Life Sciences
release: "264"
---
# Update the Status of a Manual Verification Request

You can mark the status of a manual verification request as Pending, Completed, Error, or Partial, depending on the business use case.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d258425e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d258425e66 ">To update verification requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d258425e66 ">Manage Pharmacy Benefits Verification permission set</td>

          </tr>
        </tbody>
      </table>

1. To access the Care Benefit Verify Request record page, on the care program enrollee records, on the Pharmacy Benefits Verification tab, click the verification request ID link.
2. Next to Status, click the Edit icon.
3. Select the appropriate status.
4. Save your changes.
    
    The request status on the care program enrollee record page is updated.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note For an electronic verification request, the status of a care benefit verify request records gets updated automatically.

To monitor the progress of all the benefits verification requests, go to the Care Benefit Verify Request list view and filter the records based on the status field. The status field serves as a single source of truth for all the manual and electronic verification requests.
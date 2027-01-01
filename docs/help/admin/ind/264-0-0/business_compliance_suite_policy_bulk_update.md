---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79edc0c15c2875bbff705ef4b88637e4c27b72a76a5177d14ff9e8d392bd3b43
title: Bulk Update a Compliance Policy Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_policy_bulk_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_policy_bulk_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ee5b44f9623d817593ee0c448063452ae8fd9c63228b4f253b3b9913fcccb76
description: Bulk update the status field on compliance policy clause version records that are associated with a compliance policy version.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Bulk Update a Compliance Policy Version

Bulk update the status field on compliance policy clause version records that are associated with a compliance policy version.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d13309e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13309e69 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13309e69 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_compliance_suite-264-0-0-production-enus/bad6cbd7-ce7a-4c6b-b683-769c72c9cf72/images/icon_note.png)

Note

The bulk update is processed asynchronously by calling the ComplianceBulkUpdateResponseRepresentation connect API.

Bulk update a maximum of 1000 compliance policy versions at one time.

When the Regulation and Policy Status Transition and Validation Criteria setting is turned on, records in a bulk update that don't meet the transition and validation criteria fail. You don't receive a notification about which records failed.

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Compliance Policy Versions**.
3. Open the compliance policy version record.
4. Go to the quick actions menu and click **Bulk Update**.
5. Select a status.
6. Save your changes.
    
    When the bulk update is completed, the user who initiated it receives a confirmation notification and email.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e68a5892e7697e5d4a42395f20f96130f74479a162a6aa96de721a72e92f9c22
title: Adjust Appraisals and Appraisal Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_tam_create_adj.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_tam_create_adj.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b51c6d433a6bfab45ba7bfb8c86fba404422e7a3786ee0f8ac9ce70adc646c96
description: Sales reps can adjust the appraisal price after a valuation is done, based on inspection visits and customer requested prices. Create appraisal adjustment records for specific items or at the overall appraisal level.
products:
  - Automotive
release: "264"
---
# Adjust Appraisals and Appraisal Items

Sales reps can adjust the appraisal price after a valuation is done, based on inspection visits and customer requested prices. Create appraisal adjustment records for specific items or at the overall appraisal level.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132016e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132016e71 ">To create Appraisal Adjustment records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132016e71 ">Manage Appraisals and Valuations</td>

          </tr>
        </tbody>
      </table>

Appraisal adjustments can be approved in two ways.

- Self-approval: Sales reps can approve an appraisal adjustment by themselves by changing the status of the appraisal adjustment to Approved.
- Approval process: If your org has an approval process for appraisal adjustments, sales reps can use the process to get adjustments approved. See [Approval Processes](https://help.salesforce.com/s/articleView?id=platform.what_are_approvals.htm&type=5&language=en_US).

Adjustment records once approved, cannot be edited or deleted. Only approved adjustment records are rolled up to the Total Adjustment Value fields in the appraisal or appraisal item records.

1. Create an appraisal adjustment record for appraisal.
    1. From the App Launcher, find and select **Appraisals**.
    2. Open an appraisal record.
    3. On the Appraisal Adjustments related list in the Related tab, click **New**.
    4. Enter a name for the appraisal adjustment.
    5. For Description, enter the reason for the adjustment.
    6. Select a type.
    7. Enter the adjustment value.
        
        The adjustment value can be a positive or a negative value.
    8. For Status, select **Under Review**.
    9. Save your changes.
2. Create an appraisal adjustment record for the appraisal item.
    1. From the App Launcher, find and select **Appraisal Items**.
    2. Open an appraisal item record.
    3. On the Appraisal Adjustments related list in the Related tab, click **New**.
    4. Enter a name for the appraisal adjustment.
    5. For Description, enter the reason for the adjustment.
    6. Select a type.
    7. Enter the adjustment value.
        
        The adjustment value can be a positive or a negative value.
    8. For Status, select **Under Review**.
    9. Save your changes.
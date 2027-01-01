---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c3ddb2a0acdc980515a361fab4b4a18d0933fe6d2536db557610c67498939d3
title: Create Inventory Count Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_sample_inventory_management_perform_submit_inventory_counts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_perform_submit_inventory_counts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d68c22593eec8f97fd0cb65d1d144bd1d3354772787608c7a6482d819b9328a
description: Maintain inventory levels, and verify inventory availability before every sample drop from the Sample Inventory Management dashboard. Configure periodic inventory counts, and conduct self-audits.
products:
  - Life Sciences
release: "264"
---
# Create Inventory Count Assessments

Maintain inventory levels, and verify inventory availability before every sample drop from the Sample Inventory Management dashboard. Configure periodic inventory counts, and conduct self-audits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d159763e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159763e66 ">To create inventory count assessments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159763e66 ">
              <p>Life Sciences Field Sales Representative permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Health Cloud Starter permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159763e66 ">To request an inventory audit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159763e66 ">Request audits of multiple Inventory Count Assessment records user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d159763e66 ">To audit an inventory count:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d159763e66 ">Perform audits of Inventory Count Assessment records user permission</td>

          </tr>
        </tbody>
      </table>

Here’s a video of the process to help you get started.

If you aren’t able to watch the video in full screen mode, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/play_btn.png)Learn about Sample Inventory Counting](https://salesforce.vidyard.com/watch/Z1gCe7YbqQ7zArfJYBjX75).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note As a prerequisite to performing a self-audit of your inventory count, make sure your admin deselects the Show only assigned assessment and operation records checkbox in the Sample Inventory Management admin console tile's general settings.

1. From the App Launcher, find and select **Sample Inventory Management**.
2. Under Inventory Count Assessment, click ![Plus](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/workflow_path_add.png) and select the type of inventory count assessment.
    - Initial—When you create a count assessment for the first time, the Initial assessment type is selected by default. In an Initial assessment type, the opening balance is always zero.
    - Ad hoc—An unplanned inventory count to prepare for an upcoming visit.
    - Periodic—Conducts inventory counts at regular intervals.
    - Audited—Performs a self-audit of the inventory count.
3. Under New Assessment, enter these details.
    1. Select the product that you want to submit your assessment for. You can create an assessment for multiple products at the same time.
    2. Enter the stock count.
        
        If there’s a discrepancy between the system count and the actual count, select a reason for the discrepancy.
        
        For an Ad Hoc assessment, select the purpose for performing the assessment.
        
        For an Audited assessment, specify the auditor’s ID.
    3. Click **Submit**.

#### See Also

- [Customize Actions for Inventory Processes](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_actions_count_operations.htm&release=264.0.0&type=5 "Create custom actions to override buttons in the Inventory Count Assessment records and in the Inventory Operations records.")
- [Select Custom Fields to Use for Sample Inventory Management](https://help.salesforce.com/s/articleView?id=ind.lsc_sample_inventory_management_customize_field_sets.htm&release=264.0.0&type=5 "Use field sets to define and manage your custom fields based on your specific business needs. First, create custom fields. Then, add them to field sets to show them in the inventory count assessment types, inventory operation types, product requests, and disbursement windows.")
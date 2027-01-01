---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd4c39761576c39f7bb2f52a72552c427d9e26e6ce960d2b184a0eb91278aa48
title: Configure Custody Records With Workflows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_configure_custody_records_with_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_configure_custody_records_with_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d230953b8278c31a3dd9a0c65807bdb2710504358733d4c75a2f98a0d121a7ff
description: To successfully execute the therapy orchestration workflows and capture custody data, set up a Custody Verification Type Override decision table and create a Custody Verification Type Override record.
products:
  - Life Sciences
release: "264"
---
# Configure Custody Records With Workflows

To successfully execute the therapy orchestration workflows and capture custody data, set up a Custody Verification Type Override decision table and create a Custody Verification Type Override record.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62807e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62807e66 ">To setup and manage Chain of Custody:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62807e66 ">
              <p>Health Cloud Advanced Therapy Orchestration permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Chain of Custody User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

When a therapy stage (work order) or a therapy step (work order step) is in progress, the corresponding Override Custody Verification Type When Work Order Is Changed flow or the Override Custody Verification Type When Work Order Is Step Changed flow is triggered.

These record-triggered flows invoke the Custody Verification Type Override decision table to get the custody verification type and execute the Create Custody Chain Entries subflow. The Create Custody Chain Entries subflow generates custody chain entry records and optionally creates a custody item.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Make sure the Custody Chain Entry object’s fields have field-level security set to visible.

If a custody item requires signatures, use a new flow or override a managed flow to automatically create electronic signature records when you create or update related custody chain entry records. You can also create a subflow to confirm if all signatures on a trail are complete.

For each work order, work order step, or task where the custody item requires verification, create a signature trail (digital verification setup record) and define signature details (digital verification details record). Then, use a custody verification type override record to set the verification type (number of signatures required) and link a signature trail to the custody item.

1. From Setup, in the Quick Find box, enter Decision Tables, and then click **Generate Decision Tables**.
2. Click **Enable**.
3. Click the dropdown next to the Custody Verification Type Override decision table, and then click **Activate**.
4. From the App Launcher, find and select **Custody Verification Type Overrides**, and then click **New**.
5. Add the conditions for an override.
    1. Select a work type.
    2. Select a work procedure.
    3. Select a service territory.
    4. Select a work type step.
    5. Select a country.
    6. Add a task name.
    7. For the Custody Verification Type, select the number of signatures required to verify this custody item. If you don’t need to capture signatures, select **Not Applicable**.
    8. Assign a priority to the combination of conditions.
    9. For Digital Verification Setup, if signatures are required to verify this custody item, select a signature trail.
        
        A signature trail sets the number of required signatures and determines if designated verifiers must sign the records in a specific order. After you create the trail, configure the signature details.
    10. Save your changes.
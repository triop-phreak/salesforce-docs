---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 602d50c230b04f901086e746cf786817b6d3a929c08f9502572a6742ffcd6426
title: Create a Workflow Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_create_workflow_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_create_workflow_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cbfd0e07f985799f0abde6779a96cbfa18e5275cd67df2c3472780da4029a64
description: Create a workflow path on the Quote object and configure the Draft, Submitted, and Request for Unlock stages to control when quotes are locked and unlocked.
products:
  - Life Sciences
release: "264"
---
# Create a Workflow Path

Create a workflow path on the Quote object and configure the Draft, Submitted, and Request for Unlock stages to control when quotes are locked and unlocked.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76586e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76586e66 ">To create a workflow path:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76586e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Admin Console**.
2. Select Workflow Configuration, and then select **Workflow Paths**.
3. Click **New**.
4. Enter a name.
5. For Object, select **Quote**.
6. For Field API Name, select **Status**.
7. To apply the workflow to a specific quote type, select a record type.
8. Click **Continue**.
9. Click the workflow path.
10. Configure the Draft stage.
    1. Click **Draft**, and then click **+** under Stage Operations.
    2. Enter a name for the operation.
    3. Select **Create**, **Edit**, and **Delete**.
    4. For Priority, enter 1.
    5. To add a Stage Operation Action, select action as **Submit**.
11. Configure the Submitted stage.
    1. Click **Submitted**, and then click **+** under Stage Operations.
    2. Enter a name for the operation.
    3. Deselect **Create**, **Edit**, and **Delete**.
    4. For Priority, enter 1.
    5. To add a Stage Operation Action, select action as **Request for Unlock**.
12. Configure the Request for Unlock stage.
    
    The Request for Unlock stage keeps the quote locked while an approval is pending.
    
    1. Click **Request for Unlock**, and then click **+** under Stage Operations.
    2. Enter a name for the operation.
    3. Deselect **Create**, **Edit**, and **Delete**.
    4. For Priority, enter 1.
13. Save and activate the workflow path.
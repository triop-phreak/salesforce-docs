---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a0b9bc85ac251b4145be1b52876ae7fee0434a9a9cddf4b7fef0d1e0c854a462
title: Configure Workflow Paths
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_configure_workflow_paths.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_workflow_paths.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9bcd4132c21152b2ac7e0db7f84c642ba23a4277a6dbda22855c18141d1cfb83
description: Configure workflow paths that manage state transitions for a specific Visit record type, such as Store Check.
products:
  - Life Sciences
release: "264"
---
# Configure Workflow Paths

Configure workflow paths that manage state transitions for a specific Visit record type, such as Store Check.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22288e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22288e66 ">To configure workflow paths:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22288e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select the **Life Sciences Commercial** app.
2. Click **Admin Console** and then click **Workflow Configuration**.
3. Click **Workflow Paths**.
4. Click **New**.
5. Enter a name for the new workflow path.
6. For Object, select **Visit**.
7. For Field API Name, select **Status**.
8. For Record Type, select **Store Check**.
9. Click **Continue**.
10. Save your changes.
11. Configure the stage operations. See [Configure Stage Operations](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_stage_operations.htm&release=264.0.0&type=5 "Define the specific behaviors and permissions for each visit status: Planned, In Progress, Completed.").

- **[Configure Stage Operations](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_stage_operations.htm&release=264.0.0&type=5)**  
    Define the specific behaviors and permissions for each visit status: Planned, In Progress, Completed.
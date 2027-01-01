---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e548fe50f2d790434a51017c173d81f9e0539980b8ca5620b4e7823eb830b2f
title: Run Prebuilt Data Processing Engine Definition for Collections Outbound Dialer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_run_dpe_outbound_dialer.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_run_dpe_outbound_dialer.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99e42ffbc0636797531a701e76dfee3454c9f9b35f59a28dc197520598276a7b
description: Clone, customize, and run the prebuilt Data Processing Engine definition, Filter Collection Plans by Overdue Amount. After this definition is run successfully, use this definition to create an actionable list of delinquent collections.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Run Prebuilt Data Processing Engine Definition for Collections Outbound Dialer

Clone, customize, and run the prebuilt Data Processing Engine definition, Filter Collection Plans by Overdue Amount. After this definition is run successfully, use this definition to create an actionable list of delinquent collections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d17035e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17035e68 ">To open the prebuilt Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17035e68 ">
              <p>Customize Application permission</p>
              <p>AND</p>
              <p>Modify All Data
                permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Collections and Recovery Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17035e68 ">To run the prebuilt Data Processing Engine definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17035e68 ">
              <p>Customize Application permission</p>
              <p>AND</p>
              <p>Modify All Data
                permission</p>
              <p>AND</p>
              <p>Collections and Recovery Admin permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Pipelines Base User</p>
            </td>

          </tr>
        </tbody>
      </table>

By default, the prebuilt Data Processing Engine definition, Filter Collection Plans by Overdue Amount, creates a dataset of collection plans and their corresponding accounts where the total overdue amount is greater than 100. Customize this Data Processing Engine definition according to your business requirements.

1. From Setup, in the Quick Find box, find, and select **Data Processing Engine**.
2. Search for the prebuilt definition, Filter Collection Plans by Overdue Amount, and click **Save As**.
3. Enter the name, API name, and save the changes.
4. Click the action menu of the cloned definition, and select **Activate**.
5. Open the active definition, click **Run Definition**, and then click **Next**.
6. Select one or more debug modes, and click **Run Definition**.
    
    For information about the debug modes, see [Troubleshoot Data Processing Engine Jobs with Debug Modes](https://help.salesforce.com/s/articleView?id=ind.dpe_troubleshoot_dpe_jobs_with_debug_modes.htm&language=en_US&type=5).
7. To monitor if the definition run succeeded or failed, go to Monitor Workflow Services, and [view the status](https://help.salesforce.com/s/articleView?id=ind.dpe_monitor.htm&language=en_US).
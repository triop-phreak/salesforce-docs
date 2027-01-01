---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6beab840ced600a224c403bccb7492ad74c67b2990eb97867888347f6919ad11
title: Prepare to Use Coverage Requirement Discovery for Utilization Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_prepare_to_use_cds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_prepare_to_use_cds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 482f6f4e33b2264b7a2e2b261ba401cb81f6fdbfea1644009f2bfaf1d2cb57d7
description: To start using Coverage Requirement Discovery for Utilization Management, enable the feature in Setup and assign the required permissions.
products:
  - Health
release: "264"
---
# Prepare to Use Coverage Requirement Discovery for Utilization Management

To start using Coverage Requirement Discovery for Utilization Management, enable the feature in Setup and assign the required permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64453e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64453e66 ">To configure and enable features:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64453e66 ">Health Cloud Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Clinical Decision Support and then select **Clinical Decision Support Settings**.
2. Enable the Clinical Decision Support setting.
3. In the Quick Find box, enter Users and then select **Users**.
4. Select the appropriate user.
5. Click **Permission Set Assignments**, then **Edit Assignments**.
6. Move the Health Cloud Utilization Management permission set to the Enabled Permission Sets list.
7. Save your work.
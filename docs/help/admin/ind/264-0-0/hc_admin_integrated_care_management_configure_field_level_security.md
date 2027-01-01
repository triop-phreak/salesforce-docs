---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 653a6570b7453ca37c570d9dade237f02b8059ae1e5ad085e35ef348d6301428
title: Configure Field-Level Security for Integrated Care Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_configure_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_configure_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8510159cb8119604a252df5b0b024d896ecb44f6d7ddb25a710106529cc9a3ed
description: In order for your users create care plans, ensure they have access to certain fields that are disabled by default for most user profiles.
products:
  - Health
release: "264"
---
# Configure Field-Level Security for Integrated Care Management

In order for your users create care plans, ensure they have access to certain fields that are disabled by default for most user profiles.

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
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58995e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e67 ">To modify objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e67 ">Health Cloud Admin</td>

          </tr>
        </tbody>
      </table>

Verify your users have access to these fields. If they don't, manually grant them access.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58995e104">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d58995e107">Field</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d58995e104 ">Action Plan</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Name</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Status</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d58995e104 ">Care Barrier</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Care Barrier Type</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Name</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Patient</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Problem Definition</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Status</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d58995e104 ">Goal Assignment</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Description</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Goal Assignee</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Goal Definition</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Parent Record</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Priority</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d58995e104 ">Health Condition</td>

            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Patient</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Problem Definition</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d58995e107 ">Problem Name</td>

          </tr>
        </tbody>
      </table>

Let’s walk through how you’d configure field-level security for the Name field in the Action Plan object.

1. In Setup, go to **Object Manager**.
2. Find and select **Action Plan**.
3. Click **Fields & Relationships** and click **Name**.
4. Click **Set Field-Level Security**.
5. Ensure that the field-level security is set to **Visible** for the user profiles that create care plans.
6. Save your changes.

Repeat these steps for all the fields listed in the table.
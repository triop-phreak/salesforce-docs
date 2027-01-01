---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65f4d305e82fbe64334d077cec83553480693c5f86d6434f8337c928450c7495
title: Create Service Resources for Home Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_create_service_resource.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_create_service_resource.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c184b21af038749b338fbb82c73f00b3f2307f7c2444a3f51c95f8107071eebc
description: Create a service resource record for each care resource in the field. Field Service uses these records to manage visit assignments.
products:
  - Health
release: "264"
---
# Create Service Resources for Home Health

Create a service resource record for each care resource in the field. Field Service uses these records to manage visit assignments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d166885e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d166885e63 ">To create a service resource:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166885e63 ">Create access on Service Resource</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d166885e63 ">View All Records access on User</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, open the Field Service Admin app, and then select **Service Resources**.
2. Click **New**.
3. Enter the care resource’s name in the **Name** field.
4. Select the care resource’s User record in the **User** field.
5. Select **Active** and **Include in Schedule Optimization**.
6. Set the **Resource Type** to **Technician**.
7. Save your changes.
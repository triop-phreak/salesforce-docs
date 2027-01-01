---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51b2f7665d3a0d262284d0f456b217e1b6ea735724947f239157c90ca902f29a
title: Create a Custom Permission Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_a_read_only_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_a_read_only_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bce4f06b4c1144b229a9fe3d3b5573e714909ea5690dac3577f65580fb6ce88
description: A Salesforce org that has Business Rules Engine comes with a Rule Engine Designer permission set. If you want to create custom permission sets, clone and then modify the Rule Engine Designer permission set. For example, you can create a read-only permission set for users to only view and run but not create, edit, or delete expression sets.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Custom Permission Set

A Salesforce org that has Business Rules Engine comes with a Rule Engine Designer permission set. If you want to create custom permission sets, clone and then modify the Rule Engine Designer permission set. For example, you can create a read-only permission set for users to only view and run but not create, edit, or delete expression sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d31855e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31855e69 ">To clone Rules Engine Designer permission set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31855e69 ">Manage Profiles and Permission Sets and Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31855e69 ">To assign permission sets to users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31855e69 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. In the list of permission sets, click **Clone** next to the Rules Engine Designer permission set.
3. Enter a label, such as Engine Business User, for the cloned permissions set.
    
    The API name autopopulates.
4. Save your work.
5. Select the new permission set.
6. Change the permissions for these objects so that the objects are read only:
    
    - Expression Set
    - Expression Set Version
    - Decision Matrix
    - Decision Matrix Version
    - Decision Matrix Row
    - Decision Matrix Column
    - Decision Matrix Column Range
    
    1. Under Apps, click **Object Settings**.
    2. Select an object whose permissions you want to modify.
    3. Click **Edit**.
    4. Deselect the permissions, except the read permission.
        
        ![Object permission selection](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_rules_engine-264-0-0-production-enus/1ac330d0-00f8-474e-a60a-1a72e134256b/business_rules_engine/images/read_only_permission_set.png)
    5. Save your changes.
        
        The selected permissions are applied for the object.

After you create the permission set, assign the set to relevant users.
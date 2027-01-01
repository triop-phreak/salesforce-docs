---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 562d37a22ce0acb8c9e203bcfa7894e2e5de3bc30c4045b72854ac8813b09ede
title: Assign Permission Sets to Contact Center Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_contact_center_assign_permission_sets_and_permission_set_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_assign_permission_sets_and_permission_set_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 721e4154b9cf0edb7c106d2594110299ec16365fe3a7c0ba4f7fc19efd5377b1
description: Provide contact center agents with the permission sets required to use the Contact Center in Health Cloud. Permission set licenses are assigned by default when you assign permission sets to users.
products:
  - Health
release: "264"
---
# Assign Permission Sets to Contact Center Users

Provide contact center agents with the permission sets required to use the Contact Center in Health Cloud. Permission set licenses are assigned by default when you assign permission sets to users.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173270e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173270e66 ">To use the Contact Center for Health Cloud </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173270e66 ">Contact Center for Health Cloud permission set</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The Knowledge LSF Permission Set is only available if you have the Salesforce Knowledge feature license in your org.

1. From Setup, in the Quick Find box, search for and then select **Permission Sets**.
2. Select the Contact Center for Health Cloud permission set.
3. Click **Manage Assignments**, click **Add Assignments**, select the users you want to assign to this permission set, click **Assign**, and then click **Done**.
4. Repeat the prior steps to assign users to these permission sets:
    1. Health Cloud Foundation
    2. Knowledge LSF Permission Set
    3. OmniStudio User (if you see two OmniStudio User permission sets, assign users to both of them)
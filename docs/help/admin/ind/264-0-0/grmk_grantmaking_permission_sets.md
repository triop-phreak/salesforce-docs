---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cb2faca61758524e9cfa73f5e99ed2eeac52d0abe55719bc5e106c42d1a40dc3
title: Grantmaking Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_grantmaking_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95a559941309dff1fc6b0983070f51e3790954ba74de4d3a9891c669f4d89903
description: Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Grantmaking Editions and Permissions

Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.

## Supported Editions for Grantmaking

- Nonprofit Cloud for Grantmaking: Enterprise, Unlimited, and Developer Editions
- Public Sector Solutions: Enterprise, Performance, Unlimited, and Developer Editions

## Required Grantmaking Permission Sets

The products and licenses in your org determine whether you have Grantmaking.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12127e61">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12127e64">Available In These Products</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12127e67">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d12127e61 ">Grantmaking Manager</td>

            <td data-label="Available In These Products" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d12127e64 ">
              <ul>
                <li>Nonprofit Cloud for Grantmaking</li>

                <li>Public Sector Solutions</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d12127e67 ">Assign to CRM users.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d12127e61 ">Grantmaking for Experience Cloud</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d12127e67 ">Assign to Experience Cloud users.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d12127e61 ">Grantmaking Internal Reviewer</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d12127e67 ">Assign to users who review apps within Salesforce CRM.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d12127e61 ">Grantmaking External Reviewer</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d12127e67 ">Assign to users who review apps in Experience Cloud.</td>

          </tr>
        </tbody>
      </table>

These permission sets provide access to Grantmaking objects and fields, the Grantmaking system permissions, and automatically assigns the Grantmaking permission set license. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup.

## Customizing Permissions

If you customize this feature, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets and muting permission set. This approach makes sure that users always have the latest default permissions and is an alternative to cloning permission sets.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)
- [Manage Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&type=5&language=en_US)
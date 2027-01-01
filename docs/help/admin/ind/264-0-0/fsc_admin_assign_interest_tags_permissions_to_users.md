---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b01e9ac1104a4f88ee9e6aa6bb3beb49e76970f2c478a212801861559d8b403
title: Interest Tags Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_assign_interest_tags_permissions_to_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_assign_interest_tags_permissions_to_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4517ccc752fd4d9d620ec3c83e920c476392ff845adf07e5c713e016a199641e
description: Review the supported editions and required permissions for Interest Tags.
products:
  - Manufacturing
release: "264"
---
# Interest Tags Editions and Permissions

Review the supported editions and required permissions for Interest Tags.

- [Supported Editions for Interest Tags](#fsc_admin_assign_interest_tags_permissions_to_users__interest_tags_editions)
- [Required Interest Tags Permission](#fsc_admin_assign_interest_tags_permissions_to_users__interest_tags_perms)
- [Other Required Permissions](#fsc_admin_assign_interest_tags_permissions_to_users__interest_tags_perms_other)
- [Customizing Permissions](#fsc_admin_assign_interest_tags_permissions_to_users__interest_tags_perms_customize)

## Supported Editions for Interest Tags

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Automotive Cloud: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Education Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Energy &amp; Utilities Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Financial Services Cloud: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Insurance: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Manufacturing Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Net Zero Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Nonprofit Cloud: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Public Sector Solutions: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Required Interest Tags Permission

To use Interest Tags, Salesforce admins and users need Access Interest Tags for Financial Service Cloud, a user permission, to create and assign interest tags. The products and licenses in your org determine whether you have access to this permission and how you assign it. Typically, the permission is included in a product-provided permission set.

Most products use the same permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.052631578947366%">
          <col style="width:78.94736842105263%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d957e253">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d957e256">Available In These Products</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e253 ">Interaction Summary</td>

            <td data-label="Available In These Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e256 ">
              <ul>
                <li>Automotive Cloud</li>

                <li>Energy and Utilities Cloud</li>

                <li>Insurance</li>

                <li>Manufacturing Cloud</li>

                <li>Net Zero Cloud</li>

                <li>Nonprofit Cloud</li>

                <li>Public Sector Solutions</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Some products provide different permission sets or permission set groups.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.052631578947366%">
          <col style="width:36.84210526315789%">
          <col style="width:42.10526315789473%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d957e318">Product</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d957e321">Permission Set or Permission Set Group</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d957e324">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e318 ">Education Cloud</td>

            <td data-label="Permission Set or Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e321 ">
              <ul>
                <li>Education Cloud Full Access</li>

                <li>Education Cloud Limited Access</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e324 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e318 ">Financial Services Cloud</td>

            <td data-label="Permission Set or Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e321 ">
              <ul>
                <li>Financial Services Cloud Extension</li>

                <li>Financial Services Cloud Foundations</li>

                <li>FSC Sales</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e324 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e318 ">Nonprofit Cloud</td>

            <td data-label="Permission Set or Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e321 ">
              <ul>
                <li>Fundraising_User</li>

                <li>Fundraising_Admin</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e324 ">You can use the Interaction Summary permission set or you can assign one of
              these permission set groups. Interest Tags work with many use cases. We just provide
              these permission sets for your convenience. </td>

          </tr>
        </tbody>
      </table>

Don't see your product here? Contact your account executive for more information. Or look for a permission set that includes the user permission Access Interest Tags for Financial Service Cloud. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

## Other Required Permissions

We recommend that you create a permission set for these other required permissions. You can then use permission set groups and muting permission sets to fine-tune user access.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:18.181818181818183%">
          <col style="width:27.27272727272727%">
          <col style="width:54.54545454545454%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d957e427">Type of Permission</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d957e430">Name of Permission or Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d957e433">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Type of Permission" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d957e427 ">User permission</td>

            <td data-label="Name of Permission or Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e430 ">Assign Topics</td>

            <td data-label="Notes" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d957e433 ">
              <p>Interest Tags uses Topics behind the scenes. These user
                permissions are required to assign, create, delete, and edit interest tags
                respectively.</p>
              <p style="margin-bottom:0;">To restrict who has access to create, edit, and delete interest
                tags and tag categories, give most of your users the Assign Topics permission
                only.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name of Permission or Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e430 ">Create Topics</td>

          </tr>
          <tr class="">
            <td data-label="Name of Permission or Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e430 ">Delete Topics</td>

          </tr>
          <tr class="">
            <td data-label="Name of Permission or Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e430 ">Edit Topics</td>

          </tr>
          <tr class="">
            <td data-label="Type of Permission" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d957e427 ">Object permission</td>

            <td data-label="Name of Permission or Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e430 ">Interest Tags</td>

            <td data-label="Notes" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d957e433 ">
              <p>Interest Tags store data in multiple objects. Appropriate object
                permissions (Read, Create, Edit, Delete, View All Records, and Modify All Records)
                on these objects are required to work with interest tags. </p>
              <p style="margin-bottom:0;">To restrict who can
                edit the names of Interest Tags and Tag Categories, grant most of your users View
                All Records and Read access.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Name of Permission or Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e430 ">Tag Categories</td>

          </tr>
          <tr class="">
            <td data-label="Name of Permission or Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d957e430 ">Tag Category Assignments</td>

          </tr>
        </tbody>
      </table>

## Customizing Permissions

If you customize this feature, such as adding fields, create a custom permission set. If you want to remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets. This approach ensures users always have the latest default permissions, and is an alternative to cloning permission sets.

## Customize Sharing Settings for Tag Categories

Set up user access to tag categories that belong to work groups outside of their work group by using sharing rules. When the default internal access for tag categories is set to private, create sharing rules to grant users or groups access to tag categories.

#### See Also

- [Assign and Manage Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)
- [Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&type=5&language=en_US)
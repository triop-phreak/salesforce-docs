---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b656f11933d7e6e919de9563db7bdd41225599c47ffc3e5fe1e64c17518e705d
title: Actionable Relationship Center Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/arc_editions_security_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.arc_editions_security_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3733d6f11203124f60e9e6f665f19147bbbed810bac2847669fa52352811564a
description: Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.
products:
  - Manufacturing
release: "264"
---
# Actionable Relationship Center Editions and Permissions

Review the supported products and editions for Actionable Relationship Center (ARC). Then learn about how your product handles permissions and how to assign them.

- [User Interface](#arc_editions_security_permissions__ui)
- [Editions](#arc_editions_security_permissions__editions)
- [Required ARC Permissions](#arc_editions_security_permissions__perms)
- [Customizing Permissions](#arc_editions_security_permissions__perms_customize)

## User Interface

The Actionable Relationship Center feature is available in Lightning Experience.

## Editions

- Automotive Cloud: Enterprise, Unlimited, and Developer Editions
- Communications Cloud: Enterprise, Performance, and Unlimited Editions
- Education Cloud: Enterprise, Performance, Unlimited, and Developer Editions
- Energy & Utilities Cloud: Enterprise, Performance, and Unlimited Editions
- Financial Services Cloud: Professional, Enterprise, and Unlimited Editions
- Health Cloud: Enterprise and Unlimited Editions
- Insurance Cloud: Professional, Enterprise, and Unlimited Editions
- Manufacturing Cloud: Enterprise, Unlimited, and Developer Editions
- Media Cloud: Enterprise, Performance, and Unlimited Editions
- Net Zero Cloud Growth: Enterprise, Performance, and Unlimited Editions
- Nonprofit Cloud: Enterprise, Unlimited, and Developer Editions
- Public Sector Solutions: Enterprise, Performance, Unlimited, and Developer Editions

## Required ARC Permissions

To use ARC, Salesforce admins and users need the user permission Access Actionable Relationship Center. Typically, a Salesforce admin assigns a permission set, which includes this user permission. Because this feature is included in multiple products, the products and licenses in your org determine which permission set is available.

Most products use the same permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.052631578947366%">
          <col style="width:78.94736842105263%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d510e139">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d510e142">Available In These Products</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e139 ">ARC Access</td>

            <td data-label="Available In These Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e142 ">
              <ul>
                <li>Automotive Cloud</li>

                <li>Communications Cloud</li>

                <li>Energy and Utilities Cloud</li>

                <li>Insurance Cloud</li>

                <li>Manufacturing Cloud</li>

                <li>Media Cloud</li>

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d510e207">Product</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d510e210">Permission Set or Permission Set Group</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d510e213">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e207 ">Education Cloud</td>

            <td data-label="Permission Set or Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e210 ">
              <ul>
                <li>Education Cloud Limited Access</li>

                <li>Education Cloud Full Access</li>

                <li>Education Cloud for Experience Cloud Access</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e213 ">The Education Cloud for Experience Cloud Access permission set includes the
              user permission Access Actionable Relationship Center for Partner Users.</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e207 ">Financial Services Cloud</td>

            <td data-label="Permission Set or Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e210 ">
              <ul>
                <li>Financial Services Cloud Comprehensive</li>

                <li>Financial Services Cloud Extension</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e213 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e207 ">Health Cloud</td>

            <td data-label="Permission Set or Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e210 ">
              <ul>
                <li>Health Cloud Foundation</li>

                <li>Health Cloud Starter</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e213 ">The user permission Access Actionable Relationship Center is included in other
              Health Cloud permission sets, but is disabled by default. If you use one of those
              permission sets, enable the user permission first.</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e207 ">Nonprofit Cloud</td>

            <td data-label="Permission Set or Permission Set Group" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e210 ">
              <ul>
                <li>Fundraising_User</li>

                <li>Fundraising_Admin</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d510e213 ">You can use the ARC Access permission set or for your convenience, you can
              assign one of these permission set groups.</td>

          </tr>
        </tbody>
      </table>

Don't see your product here? Contact your account executive for more information. Or look for a permission set that includes the user permission Access Actionable Relationship Center. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

## Omnistudio

Use Flexcards to show your users at-a-glance contextual information and provide them with access to relevant tasks for the data in an ARC graph. If you customize ARC with Omnistudio, [assign Omnistudio permission sets](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_financial_goal_omnistudio_permissions.htm&language=en_US).

## Customizing Permissions

If you customize ARC, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the ARC permission set in addition to your custom permission sets. This approach ensures users always have the latest default permissions and is an alternative to cloning permission sets.

#### See Also

- [Assign and Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)
- [Manage Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&type=5&language=en_US)
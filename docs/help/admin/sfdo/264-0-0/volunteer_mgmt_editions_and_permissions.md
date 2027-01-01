---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 357c0c242fe61b122939c30339e3164a8ca88893620793456a4680ad39b42223
title: Volunteer Management Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/volunteer_mgmt_editions_and_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_editions_and_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33427d8ac5abb45cd6666c793477808193e7042d640d28e062c9bf28b89e6cbe
description: Review the supported products and editions for Volunteer Management. Then learn about how your product handles permissions and how to assign them.
products:
  - Nonprofit
release: "264"
---
# Volunteer Management Editions and Permissions

Review the supported products and editions for Volunteer Management. Then learn about how your product handles permissions and how to assign them.

- [User Interface](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_editions_and_permissions.htm&release=264.0.0&type=5)
- [Editions](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_editions_and_permissions.htm&release=264.0.0&type=5)
- [Required Volunteer Management Permissions](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_editions_and_permissions.htm&release=264.0.0&type=5)
- [Customizing Permissions](https://help.salesforce.com/s/articleView?id=sfdo.volunteer_mgmt_editions_and_permissions.htm&release=264.0.0&type=5)

## User Interface

The Volunteer Management feature is available in Lightning Experience.

## Editions

Volunteer Management is available in Enterprise, Unlimited, and Developer Editions.

## Required Volunteer Management Permissions

To use Volunteer Management, Salesforce admins and users need the permission set. Typically, a Salesforce admin assigns a permission set or permission set group, which includes this user permission. Multiple products include this feature. The products and licenses in your Salesforce org determine which permission set or permissions set group is available.

Review the Volunteer Management permission sets.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:36.84210526315789%">
          <col style="width:21.052631578947366%">
          <col style="width:42.10526315789473%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13246e91">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13246e94">Available In These Products</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13246e97">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d13246e91 ">Manage Volunteer Data</td>

            <td data-label="Available In These Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d13246e94 ">
              <ul>
                <li>Nonprofit Cloud</li>

                <li>Education Cloud</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d13246e97 ">This permission set gives access to the Volunteer Management permission set
              license, user permissions, and all objects and fields.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d13246e91 ">Manage Volunteer Work in Experience Cloud</td>

            <td data-label="Available In These Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d13246e94 ">
              <ul>
                <li>Nonprofit Cloud</li>

                <li>Education Cloud</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d13246e97 ">Assign this permission set to people who use Volunteer Management features in
              an Experience Cloud portal.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d13246e91 ">Volunteer Management in Experience Cloud Guest Access</td>

            <td data-label="Available In These Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d13246e94 ">
              <ul>
                <li>Nonprofit Cloud</li>

                <li>Education Cloud</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d13246e97 ">Create a customized muting permission set to allow guest users to sign up for
              volunteer opportunities with Volunteer Management in Experience Cloud.</td>

          </tr>

        </tbody>
      </table>

Don't see your product here? Contact your account executive for more information. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

## Customizing Permissions

If you customize this feature, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets and muting permission set. This approach makes sure that users always have the latest default permissions and is an alternative to cloning permission sets.

SEE ALSO:

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&language=en_US)
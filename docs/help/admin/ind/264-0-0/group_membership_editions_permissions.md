---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad56a798bfb146123082fc61c17bea9e9071cb0d9cbe6e911df4af5abcaa7062
title: Group Membership Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/group_membership_editions_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6470c377e67aef8d4784c95a7c2b38716a8fb389724b9bb6144951cb364bc1e
description: Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Group Membership Editions and Permissions

Review the supported products, editions, and permissions for Group Membership. Then learn about how your product handles permissions and how to assign them.

- [User Interface](https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&release=264.0.0&type=5)
- [Editions](https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&release=264.0.0&type=5)
- [Required Group Membership Permissions](https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&release=264.0.0&type=5)
- [Other Required Permissions](https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&release=264.0.0&type=5)
- [Customizing Permissions](https://help.salesforce.com/s/articleView?id=ind.group_membership_editions_permissions.htm&release=264.0.0&type=5)

## User Interface

Group Membership is available in Lightning Experience.

## Editions

- Automotive Cloud: Enterprise, Unlimited, and Developer Editions
- Education Cloud: Enterprise, Performance, Unlimited, and Developer Editions
- Financial Services Cloud: Professional, Enterprise, and Unlimited Editions
- Health Cloud: Enterprise and Unlimited Editions
- Nonprofit Cloud: Enterprise, Unlimited, and Developer Editions
- Public Sector Solutions: Enterprise, Performance, Unlimited, and Developer Editions

## Required Group Membership Permissions

To use Group Membership, Salesforce admins and users need the user permission Group Membership. Typically, a Salesforce admin assigns a permission set that includes this user permission. Because the feature is included in multiple products, the products and licenses in your org determine which permission set is available.

These permission sets include the Group Membership user permission, permission set license, and full access to all Group Membership objects and fields.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2967e127">Product</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2967e130">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2967e133">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e127 ">Automotive Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e130 ">
              <ul>
                <li>Group Membership</li>

                <li>Automotive Foundation User</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e133 ">Automotive Foundation User provides access to additional fields on Party
              Relationship Groups.</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e127 ">Education Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e130 ">Education Cloud Full Access</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e133 ">See Other Required Permissions for importanat information about the merge and
              split groups workflows.</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e127 ">Financial Services Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e130 ">
              <ul>
                <li>FSC Sales</li>

                <li>FSC Service</li>

                <li>FSC Foundations</li>

                <li>FSC Sales EUOZ</li>

                <li>FSC Service EUOZ</li>

                <li>Financial Services Cloud EUOZ</li>

                <li>Financial Services Cloud Extension</li>

                <li>FSC Comprehensive</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e133 ">See Other Required Permissions for importanat information about the merge and
              split groups workflows.</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e127 ">Health Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e130 ">Health Cloud Foundation</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e133 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e127 ">Nonprofit Cloud</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e130 ">Group Membership</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e133 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e127 ">Public Sector Solutions</td>

            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e130 ">Group Membership</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2967e133 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Don’t see your product? Contact your account executive for more information. Or look for a permission set that includes the user permission Group Membership. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too

## Other Required Permissions

These permissions are required to use the guided flows for merging and splitting party relationship groups.

  
| Type of Permission | Name of Permission | Notes |
| --- | --- | --- |
| User permission | Merge and Split Groups | Merge and Split Groups is included in the Group Membership permission set, but is disabled by default. To give users access, create a custom permission set, add the Group Membership permission set to it, and enable the Merge and Split Groups user permission. Then, add the custom permission set to a permission set group. |
| Permission set | Decision Explainer Service Access | Required to view logs created by the merge and split groups guided flows. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-group_membership_household-264-0-0-production-enus/23c6b60b-958b-40eb-9a37-c8bb37514d17/images/icon_important.png)

Important

- In Education Cloud, Merge and Split Groups is included with, and enabled by default, in the Education Cloud Full Access permission set, so you don’t need to create a custom permission set.
- The merge and split groups workflows aren’t supported in Financial Services Cloud.

## Customizing Permissions

If you customize Group Membership, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the Group Membership permission set in addition to your custom permission sets. This approach ensures that you always have the latest default permissions and is an alternative to cloning permission sets.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&language=en_US)
- [Muting Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_muting.htm&language=en_US)
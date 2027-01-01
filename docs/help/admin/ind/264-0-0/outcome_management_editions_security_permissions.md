---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b6bdcdb68f95349896ad55137b02750dda3b88e72241081c562458c88130fce
title: Outcome Management Editions and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/outcome_management_editions_security_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.outcome_management_editions_security_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08aecaf30735fe1ed0ec6314465eca3dad7d3a0db036ccf21e93ccfd89c93026
description: Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Outcome Management Editions and Permissions

Review the supported products and editions for Outcome Management. Then learn about how your product handles permissions and how to assign them.

## Supported Editions for Outcome Management

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Education Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Energy and Utilities Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Net Zero Cloud: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with a Growth license</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Nonprofit Cloud: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Public Sector Solutions: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Required Outcome Management Permissions

To use Outcome Management, Salesforce admins and users need the Manage Outcomes user permission. The products and licenses in your org determine whether you have access to this permission and how you assign it. Typically, a product-provided permission set includes the permission.

Most products use the same permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:21.052631578947366%">
          <col style="width:36.84210526315789%">
          <col style="width:42.10526315789473%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2162e162">Permission Set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2162e165">Available In These Products</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2162e168">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d2162e162 ">Outcome Management</td>

            <td data-label="Available In These Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d2162e165 ">
              <ul>
                <li>Energy and Utilities Cloud</li>

                <li>Nonprofit Cloud</li>

                <li>Public Sector Solutions</li>

              </ul>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d2162e168 ">This permission set includes full access to all Outcome Management objects and
              fields, the Manage Outcomes system permission, and auto-assigns the Outcome
              Management permission set license.</td>

          </tr>
        </tbody>
      </table>

Some products provide different permission sets or permission set groups.

  
| Product | Permission Set | Notes |
| --- | --- | --- |
| Education Cloud | Education Cloud Full Access | For user access, create and assign a new permission set. Clone the Education Cloud Full Access permission set, then add the Manage Outcomes and Run Flows user permissions, as needed. Experience Cloud users don't need the Run Flows user permission to work with Outcome Management. |
| Net Zero Cloud | Net Zero Cloud Manager | This permission set provides access to the Indicator objects (which are part of Outcome Management) and includes the Manage Environmental, Social, and Governance Programs user permission, instead of the Manage Outcomes user permission. |

Don't see your product here? Contact your account executive for more information. Or look for a permission set that includes the user permission Manage Outcomes. To see what’s included in a permission set, click **View Summary** on the permission set’s detail page in Setup. Review your cloud’s documentation, too.

## Customizing Permissions

If you customize this feature, such as adding fields, create a custom permission set. To remove user permissions from the default permission set, create a muting permission set. Then, use permission set groups to assign users the default permission set in addition to your custom permission sets and muting permission set. This approach makes sure that users always have the latest default permissions and is an alternative to cloning permission sets.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US)
- [Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups.htm&type=5&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9997974294ab8f195822c74dd1f711d5a4db16a6e7e95146a2d2569df7a62d5f
title: Permission Sets in Net Zero Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_assign_permset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_assign_permset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69719f80797144876a60cdbdcc6b1d7436b00b77b2b7468f6a74d084546ec3af
description: The Salesforce platform, which underlies Net Zero Cloud , provides many base permission sets. The available permission sets depend on the product solution and add-ons that you purchase. Net Zero Cloud provides additional permission sets.
products:
  - Net Zero
release: "264"
---
# Permission Sets in Net Zero Cloud

The Salesforce platform, which underlies Net Zero Cloud , provides many base permission sets. The available permission sets depend on the product solution and add-ons that you purchase. Net Zero Cloud provides additional permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6055e85">User Permissions
                Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6055e85 ">To view permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6055e85 ">View Setup and Configuration</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6055e85 ">To assign permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6055e85 ">Assign Permission Sets</td>

            </tr>
          </tbody>
        </table>

Users need both a permission set license and permission sets to work in Net Zero Cloud. Assign permission sets for users to access Net Zero Cloud objects and fields, custom metadata, and other app and system settings. Net Zero Cloud permission sets are included with Net Zero Cloud permission set license. These permission sets extend the functionality of a Salesforce user license and provide access to particular features and tools. If you have questions about the permission sets in your org, contact your Salesforce account executive.

Object permissions specify the base-level access that users have to create, read, and edit records for each Net Zero Cloud object.

You can manage object permissions in profiles, permission sets, roles, organization-wide defaults, or sharing rules. To modify object access and settings of a permission set, you must first clone it.

#### See Also

- [Permission Sets](https://help.salesforce.com/articleView?id=platform.perm_sets_overview.htm&type=5&language=en_US)

## Determine Permission Sets to Assign

Assign permission sets to users based on their profiles.

A Salesforce admin with the Net Zero Cloud Manager permission set or the Net Zero Cloud Admin permission set has full access to all Net Zero Cloud objects and features, such as assigning permissions to users, turning on Net Zero Cloud features, and configuring Net Zero Cloud automation.

A Salesforce user with the Net Zero Cloud Manager permission set can manage the records that they created, but they can’t view or modify the records created by other users unless given access in a cloned permission set. They can access Net Zero Cloud objects, such as assets, emissions factors, and energy use. We recommend that you grant this access to a sustainability manager so that they can set and track your organization’s environmental goals.

A Salesforce user with the Net Zero Cloud Admin permission set can access Setup and turn on a subset of Net Zero Cloud features, configure Net Zero record types, load reference data, and configure Net Zero Cloud automation. This user can’t access or update the settings related to CRM Analytics features, which require additional NZC Analytics Admin and CRM Analytics+ Admin permission sets. We recommend that you grant this access to a sustainability manager who sets and tracks your organization’s environmental goals and also loads reference data, uploads business metrics, and configures feature access in Setup.

A Salesforce Platform user with the Net Zero Cloud Light permission set has full access to carbon, energy, water, and waste data entry and can view and manage carbon footprints. They can’t view and manage SBTi targets, inventories, data processing engine jobs, forecasts, and any supplier-related information. We recommend that you grant this access to a facility manager who enters and manages the energy use data of their facility for your company's carbon accounting records. They can enter energy use data by using individual records, spreadsheets, or CSV upload.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-net_zero_admin-264-0-0-production-enus/1726c75b-77a9-4106-8aee-36caf5d19b05/images/icon_note.png)

Note Net Zero Cloud Light permission set is available with a Net Zero Cloud User add-on along with either a Net Zero Cloud Starter or Net Zero Cloud Growth license. You can assign a Net Zero Cloud Light permission set only to a Salesforce Platform user, not a Salesforce user.

A Salesforce user with the Net Zero Cloud Auditor permission set has the most limited access. They can view only the records created by other users and most objects such as energy use. We recommend that you grant this access to a sustainability auditor so that they can validate the energy consumption and carbon footprint information and view the embedded dashboards.

To see the permission sets in your org, from Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**. Click any permission set label to view the details.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
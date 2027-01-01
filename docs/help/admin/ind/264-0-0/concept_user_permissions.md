---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 988ba22b6fc96dba16729d1645b82b84e398d7303b8525e87cb4bbdfd67503ac
title: User Permissions for Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/concept_user_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.concept_user_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 295bad6d380212c857e670a2e833e4beecd5c7ccea0f5f2094449fa48dbddd5e
description: Users in your Salesforce org require specific permissions to create or invoke a decision table.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# User Permissions for Decision Tables

Users in your Salesforce org require specific permissions to create or invoke a decision table.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions with Loyalty Management or Rebate Management</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-decision_table-264-0-0-production-enus/b1bf8e96-142d-4dbe-8530-1fb1952b01c0/images/icon_note.png)

Note Decision tables are also available as part of Business Rules Engine. If your org has Business Rules Engine enabled, see [Decision Tables for Business Rules Engine](https://help.salesforce.com/s/articleView?id=ind.decision_tables.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1695e65">User Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1695e68">Permissions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d1695e65 ">To create, edit, and activate a decision table</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d1695e68 ">
            <ul>
              <li>System Administrator profile</li>

              <li>Permission set of either Loyalty Management or Rebate Management</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="User Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d1695e65 ">To invoke a decision table in Flow</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d1695e68 ">
            <ul>
              <li>A profile or permission set with the Run Decision Tables permission
                enabled.<p>The Run Decision Table permission can be enabled for these
                  profiles.</p>
                <ul>
                  <li>System Administrator: Run Decision Table permission is enabled by
                    default</li>

                  <li>Contract Manager</li>

                  <li>Marketing User</li>

                  <li>Read Only</li>

                  <li>Solution Manager</li>

                  <li>Standard User</li>

                  <li>Partner Community User</li>

                  <li>Partner Community Login User</li>

                  <li>Customer Community Plus User</li>

                  <li>Customer Community Plus Login User</li>

                  <li>Customer Community User</li>

                  <li>Customer Community Login User</li>

                  <li>Channel Account User</li>

                </ul>
              </li>

              <li>Read permission on.<ul>
                  <li>The object or the custom metadata type that contains the business rules that
                    the decision table must read.</li>

                  <li>The fields that are selected as input and output fields of the decision
                    table.</li>

                </ul>
              </li>

            </ul>
            <p style="margin-bottom:0;">Users who use resources like APIs and invocable actions to invoke decision
              tables also require these permissions.</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Profiles](https://help.salesforce.com/s/articleView?id=platform.admin_userprofiles.htm&type=5&language=en_US)
- [User Permissions](https://help.salesforce.com/s/articleView?id=platform.admin_userperms.htm&type=5&language=en_US)
- [Object Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&type=5&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 45880f54c7778e9726ae5a263eab35c3211c6fffe6cf07369c2fb464ae55fa3a
title: Unified Employee License Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_types_salesforce_unified_employee.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_types_salesforce_unified_employee.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2bf19f019e5c9008c1f94793bb71395f0c8a6f2b1244a63ea696870e9a69a398
description: The Unified Employee license gives employee (internal) users access to Experience Cloud sites and employee agents in Slack and other Salesforce products. This license doesn’t provide employee users access to Lightning Experience in your Salesforce org. To grant your users access to Lightning Experience, assign them the Salesforce Platform or Salesforce user license.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Unified Employee License Details

The Unified Employee license gives employee (internal) users access to Experience Cloud sites and employee agents in Slack and other Salesforce products. This license doesn’t provide employee users access to Lightning Experience in your Salesforce org. To grant your users access to Lightning Experience, assign them the Salesforce Platform or Salesforce user license.

To simplify administration, the Unified Employee license starts with a basic employee profile configuration, which uses the [external org-wide default sharing model](https://help.salesforce.com/s/articleView?id=platform.security_owd_external.htm&language=en_US). The access scope for this sharing model is more restrictive than the scope for other internal authenticated users whose license follows the [internal org-wide sharing default](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&language=en_US). To give users access beyond the basic employee profile, you can assign license add-ons, profiles, and permission sets. With these licensing enrichments, you can standardize your licensing and still meet diverse business needs.

For example, use the All Restricted Employees group to give all users with the Unified Employee License access to specific records.

The Unified Employee license doesn’t increase feature or entitlement limits.

## Object-Level Access

This table shows the object-level access granted by the Unified Employee license.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d18010e67">Objects</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d18010e70">Access Level</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d18010e73">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e67 ">Account</td>

            <td data-label="Access Level" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e70 ">Read</td>

            <td data-label="Notes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e73 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e67 ">Activities, Events, Tasks</td>

            <td data-label="Access Level" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e70 ">Read, Create, Edit</td>

            <td data-label="Notes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e73 ">Assign the Access Activities and the Edit Events or Edit Tasks system
              permissions.</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e67 ">Case</td>

            <td data-label="Access Level" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e70 ">Read, Create, Edit</td>

            <td data-label="Notes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e73 ">Assign the Unified Employee permission set license (PSL) or another PSL that
              grants access.</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e67 ">Contact</td>

            <td data-label="Access Level" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e70 ">Read</td>

            <td data-label="Notes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e73 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e67 ">Document</td>

            <td data-label="Access Level" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e70 ">Read</td>

            <td data-label="Notes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e73 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e67 ">Employees (<a href="https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_employee2.htm" target="_blank">Employee2</a>)</td>

            <td data-label="Access Level" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e70 ">Read, Edit</td>

            <td data-label="Notes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e73 ">
              <p>Assign the Unified Employee PSL or another PSL that grants access. </p>
              <p>To
                designate a user as an employee user:</p>
              <ul>
                <li>Create a person account for that user.</li>

                <li>Associate the account with the user’s Employee2 record.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e67 ">Knowledge</td>

            <td data-label="Access Level" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e70 ">Read</td>

            <td data-label="Notes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e73 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e67 ">Custom objects</td>

            <td data-label="Access Level" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e70 ">NA</td>

            <td data-label="Notes" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d18010e73 ">
              <p>The Unified Employee license doesn't support access to custom objects, unless the
                objects are part of a security-reviewed managed package from AppExchange. This
                restriction limits you from:</p>
              <ul>
                <li>Assigning profiles, permission sets, or permission set groups that include
                  restricted custom objects to Unified Employee licensed users. </li>

                <li>Adding restricted custom objects to profiles, permission sets, or permission
                  set groups that are currently assigned to users with the Unified Employee
                  license.</li>

              </ul>
              <p style="margin-bottom:0;">For full access to custom objects, upgrade users’ licenses to one that grants
                broader access, such as the Salesforce Platform user license.</p>
            </td>

          </tr>
        </tbody>
      </table>

To assign the Unified Employee license to employee users, see [Assign the Unified Employee License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_salesforce_UEL_assign.htm&language=en_US). As part of this process, you assign users receiving the Unified Employee license to all Experience Cloud sites they access. This site assignment is a requirement to use the Login As feature for Unified Employee licensed users.

For more information about purchasing the Unified Employee license as part of the Agentforce User License stock-keeping unit (SKU), contact your Account Executive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Except for the Identity user profile, all standard user profiles are restricted from being changed to a Unified Employee profile. For more information, see [Log In as Another User](https://help.salesforce.com/s/articleView?id=xcloud.logging_in_as_another_user.htm&language=en_US).

#### See Also

- [External Organization-Wide Defaults Overview](https://help.salesforce.com/s/articleView?id=platform.security_owd_external.htm&type=5&language=en_US)
- [Set Your Internal Organization-Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&type=5&language=en_US)
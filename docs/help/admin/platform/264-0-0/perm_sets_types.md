---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72ccdd7024dd2a2e681607b21a30b186e78df6d7f410d77fcf134dd934229e88
title: Types of Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/perm_sets_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.perm_sets_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d292bc6532ae0f70dbad147a5b406f9384d88d1788a3fc3cd362891c48f8ab72
description: Salesforce offers several types of permission sets to help your users achieve their business goals.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Types of Permission Sets

Salesforce offers several types of permission sets to help your users achieve their business goals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

Depending on what you and your users want to do, you can employ a combination of permission set types when administering your Salesforce org. Salesforce offers the following permission set options.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40380e91">Permission Set Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40380e94">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d40380e97">Typical Use Case</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Permission Set Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e91 ">Custom Permission Set</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e94 ">Created by administrators based on tasks that users perform.</td>

          <td data-label="Typical Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e97 ">Users who perform the same tasks but have different personas or roles. For example,
            sometimes users who create and edit contracts are in separate departments. Create a
            permission set for the tasks, and then include the permission set in appropriate permission
            set groups based on their personas.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e91 ">Integration Permission Set</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e94 ">Offered by Salesforce for specific integrations. Only certain permission types can be
            modified by your org. The editability is based on the specific integration’s use
            case.</td>

          <td data-label="Typical Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e97 ">
            <p>You connect to the cloud to exchange data with integration partners. Integration
              permission sets define the scope of data access by Salesforce integration-related features
              and services. Depending on the integration features, integration permission sets can:</p>
            <ul>
              <li>be predefined by Salesforce but aren’t editable by your org.</li>
              <li>have no initial permissions and be fully controlled by your org.</li>
              <li>come with on-premises permissions but can be modified by you.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e91 ">Managed Permission Set</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e94 ">Installed from a managed package and has the package namespace.</td>

          <td data-label="Typical Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e97 ">Package developers include entitlements to access features in a managed package.
            Permissions in these permission sets aren’t editable by subscriber orgs.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e91 ">Session-Based Permission Set</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e94 ">Allows functional access only during a predefined session type.</td>

          <td data-label="Typical Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e97 ">You limit access to functionality for more security. Or, you sometimes limit access to
            equipment to users in certain roles. For example, let’s say your org has a custom object
            called Conference Room. A mobile app called Conference Room Sync has read and update access
            to the object. You can create a permission set to allow updates to the object only when the
            Conference Room Sync connected mobile app generates the user’s session.</td>

        </tr>
        <tr class="">
          <td data-label="Permission Set Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e91 ">Standard Permission Set</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e94 ">
            <p>Includes common permissions for a feature associated with a permission set license.
              Using standard instead of custom permission sets saves time and facilitates
              administration.</p>
            <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_standard.htm&amp;release=264.0.0&amp;type=5" title="A standard permission set consists of a group of common permissions for a particular feature associated with a permission set license. Using a standard permission set saves you time and facilitates administration because you don’t need to create a custom permission set. Standard permission sets are managed by Salesforce and can’t be deleted.">Standard Permission Sets</a> in Salesforce
              Help.</p>
          </td>

          <td data-label="Typical Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d40380e97 ">Users who require permissions for a permission set license. </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&release=264.0.0&type=5 "A permission set is a collection of settings and permissions that give users access to various tools and functions. Permission sets extend users’ functional access without changing their profiles and are the recommended way to manage your users’ permissions.")
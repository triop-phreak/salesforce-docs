---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb8f6a657012ae18899a758b49042a493fe2b2a2dae18c16cf3b4a0c5bdf3ff4
title: Create Roles for Public Sector Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_roles.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_roles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: adbf921aded8389d217c4955e3d3a1b36aaf9f290f1c45f6ac5133e791b63d82
description: Define roles for users to control their access to org data based on job responsibilities and the reporting structure of your agency.
products:
  - Public Sector
release: "264"
---
# Create Roles for Public Sector Users

Define roles for users to control their access to org data based on job responsibilities and the reporting structure of your agency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d69280e61">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69280e61 ">To view roles and role hierarchy:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69280e61 ">View Roles and Role Hierarchy</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69280e61 ">To create, edit, and delete roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69280e61 ">Manage Roles</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d69280e61 ">To assign users to roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d69280e61 ">Manage Internal Users</td>

        </tr>
      </tbody>
    </table>

Configure roles to limit access to only the records, reports, and other data that users need to complete the tasks required by their position. For example, create user roles for these personas:

- Compliance Officer
- Inspection Manager
- Inspector
- Intake Officer
- Application Reviewer

To configure access that corresponds to the reporting structure of your organization, use role hierarchies. Each role can view, edit, and report on all data owned by or shared with roles below them in the hierarchy. For example, set the Inspector role to report to the Inspection Manager, and the Inspection Manager to report to the Compliance Officer.

#### See Also

- [Controlling Access Using Hierarchies](https://help.salesforce.com/s/articleView?id=platform.security_controlling_access_using_hierarchies.htm&type=5&language=en_US)
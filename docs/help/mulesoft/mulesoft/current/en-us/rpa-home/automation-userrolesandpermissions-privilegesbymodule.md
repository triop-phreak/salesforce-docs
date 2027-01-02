---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d1cc0f15d13e5c902ac30873b88d7dd4d59048e669e895ce0d254a40d10653fd
title: List of Privileges by Module
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-home/automation-userrolesandpermissions-privilegesbymodule.md
canonical_url: https://docs.mulesoft.com/rpa-home/automation-userrolesandpermissions-privilegesbymodule
source_site: docs.mulesoft.com
content_type: documentation
content_hash: adcce2fbb85cf8bfc7e107d041a8f934bdec9208e418874d473015584ee98f32
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
---
product: RPA
---

# List of Privileges by Module

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Manager has the following privileges, which can be assigned to individual users.

To open any module, you always require the privilege for which the name ends in **Open**.

Privileges that end with **Administration** allow a user to create, change, and delete all types of
objects in the corresponding module. If the authorization only applies to a single type of object in
a module, the corresponding privileges end with **Create**, **Edit**, and **Delete**.

Privileges named **Global <…​> View** allow a user to see all the processes in the relevant view. A
user who does not have this privilege can only see processes for which they belong to the project
team.

If you assign a role to a user, the user receives all the privileges contained in the role. These
privileges are not displayed in the **Privileges** field in the user’s profile.

## Privileges for the Organization Management Module

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>Organization Management Open</strong></p></td><td><p>Open all views of the <strong>Organization Management</strong> module</p></td></tr><tr><td><p><strong>Organization Management Administration</strong></p></td><td><p>Create, change, and delete objects in the <strong>Organization Management</strong> module.</p></td></tr></tbody></table>

## Privileges for the User Management Module

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>User Management Open</strong></p></td><td><p>Open all views of the <strong>User Management</strong> module.</p></td></tr><tr><td><p><strong>User Management Administration</strong></p></td><td><p>Create, change, and delete objects in the <strong>User Management</strong> module.</p></td></tr><tr><td><p><strong>User Api Key Create</strong></p></td><td><p>Create user API keys. This privilege must be combined with the privilege <strong>User Management Administration</strong> to create a user key for another user. A user with only the privilege <strong>User API Key Create</strong> can create an API key for himself.</p></td></tr><tr><td><p><strong>User Api Key Edit</strong></p></td><td><p>Change user API keys. This privilege must be combined with the privilege <strong>User Management Administration</strong>.</p></td></tr><tr><td><p><strong>User Api Key Delete</strong></p></td><td><p>Delete user API keys. This privilege must be combined with the privilege <strong>User Management Administration</strong>.</p></td></tr><tr><td><p><strong>User Group Create</strong></p></td><td><p>Create user groups</p></td></tr><tr><td><p><strong>User Group Edit</strong></p></td><td><p>Change user groups</p></td></tr><tr><td><p><strong>User Group Delete</strong></p></td><td><p>Delete user groups</p></td></tr></tbody></table>

## Privileges for the Bot Management Module

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>Robot Management Open</strong></p></td><td><p>Open all views of the <strong>Bot Management</strong> module.</p></td></tr><tr><td><p><strong>Robot Management Administration</strong></p></td><td><p>Create, change, and delete objects of the <strong>Bot Management</strong> module.</p></td></tr><tr><td><p><strong>Service Time Create</strong></p></td><td><p>Create bot service times.</p></td></tr><tr><td><p><strong>Service Time Edit</strong></p></td><td><p>Change bot service times.</p></td></tr><tr><td><p><strong>Service Time Delete</strong></p></td><td><p>Delete bot service times.</p></td></tr></tbody></table>

## Privileges for the Process Evaluation Module

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>Process Evaluation Open</strong></p></td><td><p>Open the <strong>Process Evaluation</strong> view.</p></td></tr><tr><td><p><strong>Process Evaluation Administration</strong></p></td><td><p>Create, change, and delete objects of the <strong>Process Evaluation</strong> module.</p></td></tr><tr><td><p><strong>Global Process Evaluation View</strong></p></td><td><p>Authorization to view all processes in the <strong>Process Evaluation</strong> view, regardless of whether the current user belongs to the process team.</p></td></tr><tr><td><p><strong>Evaluation Criteria Open</strong></p></td><td><p>Open the <strong>Evaluation Criteria</strong> view.</p></td></tr><tr><td><p><strong>Create Evaluation Criteria</strong></p></td><td><p>Create evaluation criteria.</p></td></tr><tr><td><p><strong>Edit Evaluation Criteria</strong></p></td><td><p>Change evaluation criteria.</p></td></tr><tr><td><p><strong>Delete Evaluation Criteria</strong></p></td><td><p>Delete evaluation criteria.</p></td></tr><tr><td><p><strong>Process Evaluation Approval to a CoE</strong></p></td><td><p>Assign a process automation to a center of excellence. A center of excellence is a user group that is assigned <code>Center of Excellence</code> in the <strong>User Management</strong> module.</p></td></tr><tr><td><p><strong>Process Evaluation Approval to a Project Manager</strong></p></td><td><p>Assign a process automation to a project manager. A project manager is a user with the <code>Project Management</code> privilege.</p></td></tr><tr><td><p><strong>Open Evaluation Templates</strong></p></td><td><p>Open the <strong>Evaluation Templates</strong> view.</p></td></tr><tr><td><p><strong>Create Evaluation Templates</strong></p></td><td><p>Create and copy evaluation templates.</p></td></tr><tr><td><p><strong>Edit Evaluation Templates</strong></p></td><td><p>Change evaluation templates.</p></td></tr><tr><td><p><strong>Delete Evaluation Templates</strong></p></td><td><p>Delete evaluation templates.</p></td></tr></tbody></table>

## Privileges for the Process Automation Module

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>Process Automation Open</strong></p></td><td><p>Open all views of the <strong>Process Automation</strong> module.</p></td></tr><tr><td><p><strong>Process Create</strong></p></td><td><p>Create and copy a process project. To copy a project, you also need the privilege <code>Builder Usage</code>.</p></td></tr><tr><td><p><strong>Project Management</strong></p></td><td><p>Function as a project manager of a process project.</p></td></tr><tr><td><p><strong>Change Process Owner</strong></p></td><td><p>Change the process owner of a process project.</p></td></tr><tr><td><p><strong>Change Project Manager</strong></p></td><td><p>Change the project manager of a process project.</p></td></tr><tr><td><p><strong>Application Create</strong></p></td><td><p>Create an application in the <strong>Process Applications</strong> view.</p></td></tr><tr><td><p><strong>Application Edit</strong></p></td><td><p>Change an application in the <strong>Process Applications</strong> view.</p></td></tr><tr><td><p><strong>Application Delete</strong></p></td><td><p>Delete an application in the <strong>Process Applications</strong> view.</p></td></tr><tr><td><p><strong>Global Variables Create for Production phase</strong></p></td><td><p>Create global variables in the <strong>Global Variables</strong> view for use project configurations in the production phase.</p></td></tr><tr><td><p><strong>Global Variables Create for Test phase</strong></p></td><td><p>Create global variables in the <strong>Global Variables</strong> view for use project configurations in the test phase.</p></td></tr><tr><td><p><strong>Global Variables Delete</strong></p></td><td><p>Delete global variables in the <strong>Global Variables</strong> view.</p></td></tr><tr><td><p><strong>Global Variables Edit for Production phase</strong></p></td><td><p>Edit global variables in the <strong>Global Variables</strong> view for use project configurations in the production phase.</p></td></tr><tr><td><p><strong>Global Variables Edit for Test phase</strong></p></td><td><p>Edit global variables in the <strong>Global Variables</strong> view for use project configurations in the test phase.</p></td></tr><tr><td><p><strong>Process Recording</strong></p></td><td><p>Use the RPA Process Recorder.</p></td></tr></tbody></table>

## Privileges for the Process Operations Module

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>Process Execution Plans Open</strong></p></td><td><p>Open the <strong>Process Execution Plans</strong> view.</p></td></tr><tr><td><p><strong>Global Process Execution Plans View</strong></p></td><td><p>Authorization to view all processes in the <strong>Process Execution Plans</strong> view, independently of whether the current user is a member of the process team.</p></td></tr><tr><td><p><strong>Process Deployment Map Open</strong></p></td><td><p>Open the <strong>Deployment Map</strong> view.</p></td></tr><tr><td><p><strong>Upcoming Process Changes Open</strong></p></td><td><p>Open the <strong>Upcoming Process Changes</strong> view.</p></td></tr><tr><td><p><strong>Upcoming Process Changes Administration</strong></p></td><td><p>Administer objects in the <strong>Upcoming Process Changes</strong> view.</p></td></tr><tr><td><p><strong>Finance Analysis Open</strong></p></td><td><p>Open the <strong>Finance Analysis</strong> view with processes for which the current user is a member of the process team.</p></td></tr><tr><td><p><strong>Global Finance Analysis View</strong></p></td><td><p>Open the <strong>Finance Analysis</strong> view with all processes, independently of whether the current user is a member of the process team.</p></td></tr><tr><td><p><strong>Finance Analysis Edit</strong></p></td><td><p>Change finance analyses.</p></td></tr><tr><td><p><strong>Billing Report Open</strong></p></td><td><p>Open the <strong>Usage Summary</strong> view.</p></td></tr></tbody></table>

## Privileges for the Process Monitoring Module

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>Process Monitoring Open</strong></p></td><td><p>Open all views of the <strong>Process Monitoring</strong> module.</p></td></tr><tr><td><p><strong>Robot State and Operation Open</strong></p></td><td><p>Open the <strong>Robot State and Operation</strong> view.</p></td></tr><tr><td><p><strong>Process Streaming Open</strong></p></td><td><p>Open the <strong>Process Streaming</strong> view.</p></td></tr></tbody></table>

## Privileges for the My RPA Module

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>Global Process Evaluation View</strong></p></td><td><p>View all processes in the views <strong>Process Evaluation</strong> and <strong>My RPA</strong> &gt; <strong>Team Backlog</strong>, regardless of whether the user belongs to the process team.</p></td></tr><tr><td><p><strong>Unprocessed Task List Open</strong></p></td><td><p>Open the <strong>Unprocessed Tasks</strong> view.</p></td></tr><tr><td><p><strong>Unprocessed Task List Edit</strong></p></td><td><p>Change the <strong>Unprocessed Tasks</strong> view.</p></td></tr></tbody></table>

## Privileges for the Dashboard Module

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>Dashboard Open</strong></p></td><td><p>Open all views of the <strong>Dashboard</strong> module.</p></td></tr><tr><td><p><strong>Dashboard Administration</strong></p></td><td><p>Create, change, and delete objects of the <strong>Dashboard</strong> module.</p></td></tr></tbody></table>

## Privileges for the Alerting Module

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>Alerting Open</strong></p></td><td><p>Open all views of the <strong>Alerting</strong> module.</p></td></tr><tr><td><p><strong>Alerting Administration</strong></p></td><td><p>Create, change, and delete objects of the <strong>Alerting</strong> module.</p></td></tr></tbody></table>

## Privileges of the RPA Builder Category

The **Activity Library** is managed only in the RPA Builder.

Learn how to [use the Activity Library in RPA Builder](https://docs.mulesoft.com/rpa-builder/latest/activity-library).

<table><colgroup><col> <col></colgroup><thead><tr><th><strong>Privilege</strong></th><th><strong>Permitted Action</strong></th></tr></thead><tbody><tr><td><p><strong>Builder Usage</strong></p></td><td><p>Use the RPA Builder.</p></td></tr><tr><td><p><strong>Activity Library Administration</strong></p></td><td><p>Manage the <strong>Activity Library</strong> in the RPA Builder.</p></td></tr><tr><td><p><strong>Activity Library Open</strong></p></td><td><p>Open the <strong>Activity Library</strong> in the RPA Builder.</p></td></tr></tbody></table>

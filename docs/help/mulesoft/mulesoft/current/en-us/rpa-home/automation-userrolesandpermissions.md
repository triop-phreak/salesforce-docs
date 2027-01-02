---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0b7640cc1a76a7a87720c8be2213b9669c45dd7ee6a13aba1054fd1523df6bef
title: User Roles and Permissions
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-home/automation-userrolesandpermissions.md
canonical_url: https://docs.mulesoft.com/rpa-home/automation-userrolesandpermissions
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5f76f3630a863e7a1927bbec7f8e5b18d5bd7c6f17c1f91fd8ced8d7ca10e627
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
---
product: RPA
---

# User Roles and Permissions

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Automating a process takes an interdisciplinary team. Knowledge, skills, and responsibilities are
distributed over several different persons. Not everyone can do anything or should know anything for
security reasons. These restrictions are implemented as user roles and permissions in RPA Manager.

## User Permission Scopes

Permissions determine what users of the RPA products can see and do:

- See and open

  - a module

  - a view

  - an object and its data

- Perform an action in a view

- Create objects

- Edit data

- Transition objects

- Take decisions

- Use products

- Analyze data

- Monitor

  - usage

  - performance

- Report results

## User Permissions Types

Permissions have different scopes and purposes. They can be combined.

<table><colgroup><col> <col> <col></colgroup><thead><tr><th><strong>Permission Type</strong></th><th><strong>Scope</strong></th><th><strong>Example</strong></th></tr></thead><tbody><tr><td><p><strong>Privileges</strong> / <strong>RPA (Deprecated) Permissions</strong></p></td><td><div><div><ul><li><p>Predefined fine-granular permissions to view and process data.</p></li><li><p>Can be compiled to individual roles.</p></li><li><p>For some tasks users need individual permissions or assignments additional to privileges.</p></li><li><p>Are deprecated after the migration of RPA Manager to Anypoint Access Management</p></li></ul></div></div></td><td><div><div><p>You can guess the purpose of these example privileges from their name:</p></div><div><ul><li><p><code>Process Automation Open</code></p></li><li><p><code>Project Management</code></p></li><li><p><code>Process Evaluation Approval to a Project Manager</code></p></li><li><p><code>Open Evaluation Templates</code></p></li><li><p><code>Builder Usage</code></p></li><li><p><code>Create Global Variables</code></p></li><li><p><code>Edit Evaluation Templates</code></p></li><li><p><code>Change Project Manager</code></p></li><li><p><code>Upcoming Process Changes Administration</code></p></li></ul></div></div></td></tr><tr><td><p><strong>RPA Permissions</strong></p></td><td><div><div><ul><li><p>Role-like permissions</p></li><li><p>For some tasks users need individual permissions or assignments additional to permissions.</p></li></ul></div></div></td><td><div><div><p>You can guess the purpose of these example privileges from their name:</p></div><div><ul><li><p><code>RPA Automations Designer</code></p></li><li><p><code>RPA Performance Analyzer</code></p></li></ul></div></div></td></tr><tr><td><p><strong>Roles</strong></p></td><td><div><div><ul><li><p>Combination of privileges.</p></li><li><p>Users can have more than one role.</p></li><li><p>Are deprecated after the migration of RPA Manager to Anypoint Access Management</p></li></ul></div></div></td><td><p>The role <code>Business User</code> could include the privileges <code>Activity Library Administration</code>, <code>Activity Library Open</code>, <code>Dashboard Open</code>, <code>Process Automation Open</code>, and <code>Process Recording</code>.</p></td></tr><tr><td><p><strong>Assignments</strong></p></td><td><div><div><ul><li><p>Permissions valid for a phase in the lifecycle of a project.</p></li><li><p>Enable a user to assume responsibility for a project.</p></li><li><p>Assignments are combined with privileges.</p></li></ul></div></div></td><td><div><div><ul><li><p>A user who is part of a user group marked as <code>Center of Excellence</code> also needs the privilege <code>Process Create</code> to start the automation of a process.</p></li><li><p>RPA developers need the privilege <code>Process Automation Open</code> to see which newly designed processes they can build. They need the privilege <code>Builder Usage</code> and the permission for the build phase as a team member to work on the implementation of the process in RPA Builder. If senior RPA developers need to check the build first before running tests in RPA Manager, the project manager can assign them the advanced permission <code>Release to Test</code>.</p></li></ul></div></div></td></tr><tr><td><p><strong>Individual Permission</strong></p></td><td><div><div><ul><li><p>Permissions for security relevant process elements.</p></li><li><p>Granted only to selected users on element creation.</p></li></ul></div></div></td><td><div><div><p>Credentials can only be used by users selected on creation.</p></div></div></td></tr><tr><td><p><strong>Transferred Permission</strong></p></td><td><div><div><ul><li><p>API Keys are assigned to users whose identity and permission set is used to complete tasks via REST API.</p></li><li><p>API Keys have an expiration date.</p></li></ul></div></div></td><td><p>API Keys are needed when an RPA Manager Invocable Configuration is included into a Composer Flow.</p></td></tr></tbody></table>

## See Also

- [RPA Manager Overview](https://docs.mulesoft.com/rpa-manager/)

- [Assign Privileges to a User](https://docs.mulesoft.com/rpa-manager/usermanagement-manage#assign-privileges-to-a-user)

- [List of Privileges by Module](https://docs.mulesoft.com/rpa-home/automation-userrolesandpermissions-privilegesbymodule)

- [Designate User Groups As Centers of Excellence](https://docs.mulesoft.com/rpa-manager/usermanagement-assemble#designate-user-groups-as-centers-of-excellence)

- [Assign Permissions to a Process Team Member](https://docs.mulesoft.com/rpa-manager/processautomation-manage#projectdata-processteam)

- [Manage Credentials](https://docs.mulesoft.com/rpa-manager/processautomation-prepare-deployment-credential)

- [Create an API key for a User](https://docs.mulesoft.com/rpa-manager/usermanagement-connect#create-an-api-key-for-a-user).

- [Anypoint Access Management](https://docs.mulesoft.com/access-management/)

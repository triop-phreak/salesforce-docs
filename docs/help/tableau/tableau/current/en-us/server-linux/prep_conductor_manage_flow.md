---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b9852e08587465cb3ee8413529ea59b521862a0e74e27120ecfd08c5d05f65c4
title: Manage a Flow
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/prep_conductor_manage_flow.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/prep_conductor_manage_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4163a2879986075812f3a3ef763fcb3cc2922be1eb8864c8ed5f14bd58eaa856
description: Manage published flows on Tableau Server or Tableau Cloud.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Manage a Flow

Once you publish a flow to Tableau Server or Tableau Cloud, you can manage your flows and make changes to them as necessary. This topic describes the various actions you can take to manage your flows.

**Note**: The content in this topic applies to both Tableau Server and Tableau Cloud, exceptions are called out specifically.

## Managing your flows

**Following is a list of actions you can take to manage your flows:**

- **Create flows:** Starting in version 2020.4, as a Creator you can create flows directly on the web. From the Home page, click Create > Flow or from the Explore page, click New > Flow. For more information, see [Tableau Prep on the Web](https://help.tableau.com/current/server-linux/en-us/prep_web_auth.htm).
- **Edit flows:** Starting in version 2020.4, as a Creator you can edit flows directly on the web. Navigate to the list of flows, select Actions and click Edit Flow, or open a flow and click the Edit button.
    
    When you edit a flow, your changes are moved to a draft state. When you're finished, publish your flow to commit your changes and create a new version of the flow. For more information, see [Autosave and working with drafts](https://help.tableau.com/current/server-linux/en-us/prep_web_auth.htm#autosave).
    
    You can edit the data connection using the Edit Connection menu option from the Connections view, Actions (…) menu for the data source. The new connection is saved and used the next time the flow runs in Tableau Prep Conductor. However, when you open the flow to view it, the original connection persists and won't be updated until you edit the flow, update the connector, and republish it.
    
    If you open, edit, and republish the flow without changing the original connection, any connection changes made using the Edit Connection menu will be overridden and replaced with the original connection.
- **Upload flows** (version 2026.2.4 and later) As a Creator, you can upload a flow file into Tableau Cloud from the Home or Explore pages, just like Tableau workbooks. Embedding credentials is not currently supported. After the flow is uploaded, you can either edit the connection or edit the flow, and republish it with the embedded credentials.
    
    If you upload a flow that outputs to a different server, after you upload it, you'll need to edit the output to point to the correct project on the new server before running the flow.
- **Run flows:** As a Creator, you can manually run a flow in addition to creating scheduled flows tasks that run at a specific time. Explorer (can publish) users can also run flows if the Server Administrator has granted this permission.
- **Note**: The Data Management is not required to manually run flows, but is required to schedule flows to run.
- Navigate to the list of flows, select one or more flows you want to run, select Actions and click Run Now.
- **Tag:** Tags are keywords you can create for flows to help you find, filter, and categorize content. Authors can add tags to flows when they publish it. But you can also add tags to any workbook, view, or data source that you are allowed to access and you can delete any tags you have added. You can add a tag to a list of flows.
    
    Navigate to the list of flows, select one or more items you want to tag, select Actions and click Tag. To add a tag to a specific flow you can do it from the list of flows as described above. Open the Flow, from the Overview tab, select Actions, and click Tag.
- **Change Owner:** Administrators and flow owners can change owners to any Creator on their site. In versions 2025.1 and earlier, they could only change the owner to themselves. For more information, see [Manage Content Ownership](https://help.tableau.com/current/online/en-us/owner.htm?).
- **Permissions:** You can set permissions for users and specify if they can perform edit actions like save, download, move to a different project and delete. In addition, you can specify who can view and run the flow.
- **Download:** You can download a flow to view or modify it using Tableau Prep Builder. To download a flow, you need download permissions. You’ll have that by default if you are the owner, but you might need to add it for other users.
- **Revision History:** When you make a change to the flow, and republish it to the same project with the same name, a new version of the flow is created. You can view the revision history by selecting revision history from the actions menu. Flow owners have permissions to restore a previous version of a flow.
- **Move:** You can move flows between projects. To move a flow, users need Move permission. You’ll have that by default for flows you own, but you might need to add it for other users.
- **Rename:** You can rename a flow. To rename a flow, users need the Save permission. You'll have that by default for flows you own, but you might need to add it for other users.
- **Delete:** You can delete a flow. To delete a flow, users need the Delete permission. You’ll have that by default for flows you own, but you might need to add it for other users. Starting in version 2025.3, you can now retrieve deleted flows from the Recycle Bin. For more information, see [Recover deleted flows](https://help.tableau.com/current/prep/en-us/prep_save_share.htm#recover-deleted-flows).

### Who can do this

Tableau Server Administrator

**Can do the following tasks across all the sites:**

- Create flows
- Edit published flows
- Upload flows
- View a list of all draft flows
- Run flows
- Delete flows
- Turn on and configure Recycle Bin
- Recover deleted flows
- Download flows
- Change Owner
- Change Permissions
- Change Project
- Add/Remove Tags
- Change Description
- Change Name
- Update Flow Task
- Delete Flow Task
- Create a Flow Task\*
- Version Management\*

\*Some additional conditions apply to these actions:

- To create a flow task:
    
    - A flow schedule must be available. In Tableau Server, only Server Administrators can create a schedule. In Tableau Cloud, users with permissions to schedule flow tasks can create a custom schedule. For more information, see [Schedule Flow Tasks](https://help.tableau.com/current/online/en-us/prep_conductor_schedule_flow_task.htm).
    - The flow must have at least one output step.
    - The flow version must be compatible with the Tableau Server version.
- Version management:
    
    - Revision history must be enabled on the site.
    - User role is allowed to publish to the project.

Tableau Site Administrator

**Can do the following tasks on flows published to the sites that they are site administrator for:**

- Create flows
- Edit published flows
- Upload flows
- View a list of all draft flows
- Run flows
- Delete flows
- Turn on and configure Recycle Bin
- Recover deleted flows
- Download flows
- Change Owner
- Change Permissions
- Change Project
- Add/Remove Tags
- Change Description
- Change Name
- Update Flow Task
- Delete Flow Task
- Create a Flow Task\*
- Version Management\*

Some additional conditions apply to these actions:

- To create a flow task:
    
    - A flow schedule must be available. In Tableau Server, only Server Administrators can create a schedule. In Tableau Cloud, users with permissions to schedule flow tasks can create a custom schedule. For more information, see [Schedule Flow Tasks](https://help.tableau.com/current/online/en-us/prep_conductor_schedule_flow_task.htm).
    - The flow must have at least one output step.
    - The flow version must be compatible with the Tableau Server version.
- Version management:
    
    - Revision history must be enabled on the site.
    - User role is allowed to publish to the project.

Project Leader

**Can do the following tasks on flows published to the projects where they have project leader permissions:**

- Create flows
- Edit published flows
- Upload flows
- Run Flows
- Delete
- Download
- Change Permissions
- Change Project
- Add/Remove Tags
- Change Description
- Change Name
- Update Flow Task
- Delete Flow Task
- Create a Flow Task\*
- Version Management\*

\*Some additional conditions apply to these actions:

- To create a flow task:
    
    - A flow schedule must be available. In Tableau Server, only Server Administrators can create a schedule. In Tableau Cloud, users with permissions to schedule flow tasks can create a custom schedule. For more information, see [Schedule Flow Tasks](https://help.tableau.com/current/online/en-us/prep_conductor_schedule_flow_task.htm).
    - The flow must have at least one output step.
    - The flow version must be compatible with the Tableau Server version.
- Version management:
    
    - Revision history must be enabled on the site.
    - User role is allowed to publish to the project.

Project Owner

**Can do the following tasks on flows published to the projects that they own:**

- Create Flows
- Edit published flows
- Upload flows
- Run Flows
- Delete
- Download
- Change Permissions
- Change Project
- Add/Remove Tags
- Change Description
- Change Name
- Update Flow Task
- Delete Flow Task
- Create a Flow Task\*
- Version Management\*

\* Some additional conditions apply to these actions:

- To create a flow task:
    
    - A flow schedule must be available. In Tableau Server, only Server Administrators can create a schedule. In Tableau Cloud, users with permissions to schedule flow tasks can create a custom schedule. For more information, see [Schedule Flow Tasks](https://help.tableau.com/current/online/en-us/prep_conductor_schedule_flow_task.htm).
    - The flow must have at least one output step.
    - The flow version must be compatible with the Tableau Server version.
- Version management:
    
    - Revision history must be enabled on the site.
    - User role is allowed to publish to the project.

Flow Owner

**Can do the following tasks on flows that they own:**

- Create Flows
- Edit Draft (flows they own) and Published Flows
- Upload flows
- Run flows
- Delete flows
- Recover deleted flows (with Recycle Bin turned on by administrator)
- Download flows
- Change Owner
- Change Permissions
- Change Project
- Add/Remove Tags
- Change Description
- Change Name
- Update Flow Task
- Delete Flow Task
- Create a Flow Task\*
- Version Management\*

\*Some additional conditions apply to these actions:

- To create a flow task:
    
    - A flow schedule must be available. In Tableau Server, only Server Administrators can create a schedule. In Tableau Cloud, users with permissions to schedule flow tasks can create a custom schedule. For more information, see [Schedule Flow Tasks](https://help.tableau.com/current/online/en-us/prep_conductor_schedule_flow_task.htm).
    - The flow must have at least one output step.
    - The flow version must be compatible with the Tableau Server version.
- Version management:
    
    - Revision history must be enabled on the site.
    - User role is allowed to publish to the project.

User with Creator License

**Can do the following tasks:**

- Create Flows
- Edit Draft (flows they own) and Published Flows
- Upload flows
- Run Flows (with Run flow permissions)
- Delete (with delete permissions)
- Recover deleted flows (with Recycle Bin turned on by administrator)
- Download (with download or Save as, and read permissions)
- Change Permissions (with Change Permissions)
- Change Project (with move permissions, and write permissions on the destination project)
- Add/Remove Tags (with read permissions)
- Change Description (with Save permissions)
- Change Name (with Save permissions)
- Update Flow task (with Execute permissions)
- Delete Flow Task (with Execute permissions)
- Create a Flow Task\* (with Execute permissions)
- Version Management\* (with view, read, save as, download permissions)

\* Some additional conditions apply to these actions:

- To create a flow task:
    
    - A flow schedule must be available. In Tableau Server, only Server Administrators can create a schedule. In Tableau Cloud, users with permissions to schedule flow tasks can create a custom schedule. For more information, see [Schedule Flow Tasks](https://help.tableau.com/current/online/en-us/prep_conductor_schedule_flow_task.htm).
    - The flow must have at least one output step.
    - The flow version must be compatible with the Tableau Server version.
- Version management:
    
    - Revision history must be enabled on the site.
    - User role is allowed to publish to the project.

User with Explorer License

**Can do the following tasks:**

**Note**: Starting in version 2020.4, Explorer license users can no longer run flows on Tableau Server, even if the Server Administrator assigns the Run Flow: Allowed permissions.

- Explorer (can publish) license users with Run Flow: Allowed permissions can run flows on Tableau Server and Tableau Cloud.
- Delete (with delete permissions)
- Recover deleted flows (with Explorer (can publish) permissions and Recycle Bin turned on by administrator)
- Download (with download or Save as, and read permissions)
- Change Permissions (with Change Permissions)
- Change Project (with move permissions and write permissions on the destination project)
- Add/Remove Tags (with read permissions)
- Change Description (with Save permissions)
- Change Name (with Save permissions)
- Update Flow task (with Execute permissions)
- Delete Flow Task (with Execute permissions)
- Create a Flow Task\* (with Execute permissions)
- Version Management\* (with view, read, save as, download permissions)

\*Some additional conditions apply to these actions:

- To create a flow task:
    
    - A flow schedule must be available. In Tableau Server, only Server Administrators can create a schedule. In Tableau Cloud, users with permissions to schedule flow tasks can create a custom schedule. For more information, see [Schedule Flow Tasks](https://help.tableau.com/current/online/en-us/prep_conductor_schedule_flow_task.htm).
    - The flow must have at least one output step.
    - The flow version must be compatible with the Tableau Server version.
- Version management:
    
    - Revision history must be enabled on the site.
    - User role is allowed to publish to the project.

User with Viewer License

Viewers cannot manage flows, they can however view the flow and the different versions of the flow.

For more information about the full capabilities you can set on flows, see [Permission capabilities](https://help.tableau.com/current/server/en-us/permissions.htm).
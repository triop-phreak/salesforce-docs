---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f336b8c29152043eb3701bdd5fafabf10835391a3ce5177339f6902ccf645d3b
title: Managing the Bot Workflow Library
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-manager/processautomation-manage-botworkflowlibrary.md
canonical_url: https://docs.mulesoft.com/rpa-manager/processautomation-manage-botworkflowlibrary
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 737c21e94af6c25e4186996ceebe2310596594129d076b860a24631d2f2c5cf5
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
---
product: RPA Manager
---

# Managing the Bot Workflow Library

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The **Bot Workflow Library** view shows all bot workflows in the RPA Builder Activity Library.

You can do the following to view and manage the workflows:

- Create, edit, and delete tags for the library.

- View an outline of a workflow.

- Edit the description and the tags of a workflow.

## Before You Begin

- Ask an organization administrator in Access Management to assign you the required permissions:

  <table><colgroup><col> <col> <col></colgroup><thead><tr><th>Action</th><th>RPA Permission</th><th>Deprecated RPA Permission</th></tr></thead><tbody><tr><td><p>Open the <strong>Process Automation</strong> module.</p></td><td><p>RPA Administrator</p></td><td><p>Process Automation Open</p></td></tr><tr><td><p>Open the Bot Workflow Library.</p></td><td><p>RPA Automations Contributor, RPA Automations Manager</p></td><td><p>Activity Library Open</p></td></tr><tr><td><div><div><ul><li><p>Create tags for the library.</p></li><li><p>Add, edit, and remove tags from bot workflows.</p></li><li><p>Add and edit bot workflow descriptions.</p></li></ul></div></div></td><td><p>RPA Automations Manager</p></td><td><p>Activity Library Administration</p></td></tr></tbody></table>

## Viewing Bot Workflows

Get an overview of all bot workflows.

### View the List of All Bot Workflows

Open the **Bot Workflow Library** view in the **Process Automation** module to view the list of all
bot workflows and see their purpose.

### View an Outline of a Bot Workflow

View the outline of a bot workflow to better understand how it works:

1.  Open the **Bot Workflow Library** view in the **Process Automation** module.

2.  Click **Details** (![eye symbol](/mulesoft/current/en-us/rpa-manager/_images/show-icon.png)) in the panel of the workflow to view.

3.  Click **Back** to view the list of all bot workflows.

## Managing Bot Workflows

Change the descriptions and tags of bot workflows.

### Change the Description of a Bot Workflow

Edit the description of a bot workflow tag to render it more precisely:

1.  Open the **Bot Workflow Library** view in the **Process Automation** module.

2.  Click **Edit** (![pen-to-paper symbol](/mulesoft/current/en-us/rpa-manager/_images/edit-icon.png)) in the panel of the workflow to
    edit.

3.  In the **Edit <Bot Workflow Name>** window, change the description.

4.  Click **Update**.

### Change the Tags of a Bot Workflow

Add or remove tags of a bot workflow to define it more precisely:

1.  Open the **Bot Workflow Library** view in the **Process Automation** module.

2.  Click **Edit** (![pen-to-paper symbol](/mulesoft/current/en-us/rpa-manager/_images/edit-icon.png)) in the panel of the workflow to
    edit.

3.  In the **Edit <Bot Workflow Name>** window, add or remove tags.

4.  Click **Update**.

## Managing Bot Workflow Tags

Create, edit, and delete bot workflow tags. Users assign the tags to bot workflows in RPA Manager
and RPA Builder. Changes affect all tags, regardless of their assignment.

### Create a New Bot Workflow Tag

Create a new bot workflow tag to categorize workflows:

1.  Open the **Bot Workflow Library** view in the **Process Automation** module.

2.  Click **Manage Bot Workflow Tags**.

3.  In the **Bot Workflow Library Tags** view, click **Create**.

4.  In the **Create Bot Workflow Library Tag** window, enter a name.

5.  Click **Create**.

### Edit a Bot Workflow Tag

Edit a bot workflow tag to define it more precisely:

1.  Open the **Bot Workflow Library** view in the **Process Automation** module.

2.  Click **Manage Bot Workflow Tags**.

3.  In the **Bot Workflow Library Tags** view, click **Edit**
    (![pen-to-paper symbol](/mulesoft/current/en-us/rpa-manager/_images/edit-icon.png)) in the panel of the tag to edit.

4.  In the **Edit Bot Workflow Library Tag** window, change the name.

5.  Click **Update**.

### Delete a Bot Workflow Tag

Delete a bot workflow tag if it’s no longer relevant:

1.  Open the **Bot Workflow Library** view in the **Process Automation** module.

2.  Click **Manage Bot Workflow Tags**.

3.  In the **Bot Workflow Library Tags** view, click **Delete**
    (![trash symbol](/mulesoft/current/en-us/rpa-manager/_images/delete-icon.png))in the panel of the tag to delete.

4.  Confirm the deletion.

Assigned tags are removed from workflows upon deletion.

## See Also

- [RPA Builder: Activity Library Explorer](https://docs.mulesoft.com/rpa-builder/latest/activity-library-explorer)

- [Upcoming Process Changes](https://docs.mulesoft.com/rpa-manager/processoperations-upcomingprocesschanges)

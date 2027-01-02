---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 269c0644739b62d986996a56dc720934477e7258f2b3a21bc0b97c4e636a1019
title: Workbench Elements in Detail
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/6.6/workbench-elements-in-detail.md
canonical_url: https://docs.mulesoft.com/rpa-builder/6.6/workbench-elements-in-detail
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dbcdc908d5b7bd2290278ea9a348e2aa6815f91973d54ff44fd5f3c7e2302897
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.6"
latest: false
---
---
product: RPA Builder
version: 6.6
---

# Workbench Elements in Detail

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Workbench contains a graphical representation of a Workflow. The Workflow type shows as a
watermark in the upper right corner. The Workbench is capable of holding several windows as tabs,
which enables you to work on more than one project at a time. Hold the mouse pointer over a tab for
a short time and the path to the folder where the project is stored shows as a tooltip.

![The Workbench showing the location path tooltip](/mulesoft/current/en-us/rpa-builder/6.6/_images/workbench-tooltip.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>Multiple Workflows organized in tabs</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>Project location tooltip</td></tr><tr><td><i data-value="3"></i><b>3</b></td><td>Workflow type icon</td></tr></tbody></table>

## Selecting Objects

To select an object, click on its icon. Selected objects show a blue border and their properties
show in the Properties panel. Right-click to access a context menu for any Workbench element:

![The context menu of a Workbench element](/mulesoft/current/en-us/rpa-builder/6.6/_images/workbench-context-menu2.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The context menu</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The selected object</td></tr></tbody></table>

To select more than one object, press and hold _Ctrl_ or _Shift_ while clicking to select the
objects. If you drag an object into the Workbench, it is automatically selected.

## Context Menu Options

The context menu consists of the following elements:

- (![The Record icon](/mulesoft/current/en-us/rpa-builder/6.6/_images/record-icon.png)) **Record**

  Starts RPA Recorder to record an activity and append it to the workflow depending of the context:

  - If you click a Transaction element, the option changes to **Record Into** and adds the recorded
    activities at the end of the transaction.

  - If you click an action step, you can choose between **Record Before** and **Record After** to
    decide where to append the recorded actions.

- **Disable/Enable**

  Use this option to disable an Action Step and prevent its execution or to enable an Action Step
  that was previously disabled. Disabled Action Steps are greyed out on the workbench.

- **Enable All Selected/Disable All Selected**

  Use this option to disable or enable multiple Action Steps simultaneously.

- **Save As Template**

  Saves the selected Action Step and its settings as a template that you can use again later. See
  [Managing User Templates](https://docs.mulesoft.com/rpa-builder/6.6/managing-user-templates) for additional details about creating,
  importing, and exporting Templates.

- **Select all steps of same type**

  Selects all Action Steps of the same type as the one you have clicked on. This option enables you
  to change the properties of these Action Steps uniformly.

- **Mapped to Action Steps**

  Shows all incoming Pin variables associated with this Action Step. Click on the name of a variable
  to select the Action Step that populates that variable.

- **Set Breakpoint**

  Sets a breakpoint for an Action Step, which causes the Workflow to stop at this point during its
  execution in Debug mode.

- **Rename**

  Enables you to rename the selected element.

- **Collapse All**

  Collapses all levels of the Workflow to the highest level shown in the current view. Use the
  **Collapse All** (![The Collapse All button](/mulesoft/current/en-us/rpa-builder/6.6/_images/minus-icon.png)) button to collapse
  individual elements.

- **Expand All**

  Fully expands all levels of the Workflow on view. Use the **Expand All**
  (![The Expand All button](/mulesoft/current/en-us/rpa-builder/6.6/_images/add-icon.png)) button to expand individual elements.

## See Also

- [Workbench Toolbar Overview](https://docs.mulesoft.com/rpa-builder/6.6/workbench-toolbar-overview)

- [Managing User Templates](https://docs.mulesoft.com/rpa-builder/6.6/managing-user-templates)

- [Workflow Elements in Detail](https://docs.mulesoft.com/rpa-builder/6.6/workflow-elements-in-detail)

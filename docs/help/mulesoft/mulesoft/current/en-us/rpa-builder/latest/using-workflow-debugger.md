---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 54d212a1c24553896fd2f6350016b3468a667f8af79b36b4325e2a6d1df7b1af
title: Using Workflow Debugger
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/rpa-builder/latest/using-workflow-debugger.md
canonical_url: https://docs.mulesoft.com/rpa-builder/latest/using-workflow-debugger
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 07e1766ebbd2ccd4a9175840ac6b788b62133b722b31e25930bc479fb4aba524
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.7"
latest: true
---
---
product: RPA Builder
version: 6.7
is-latest-version: true
---

# Using Workflow Debugger

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

RPA Builder provides an integrated debugger for Workflows.

To use the debugger, click **Debug Workflow** (![The Debug Workflow icon](/mulesoft/current/en-us/rpa-builder/latest/_images/debug-icon.png))
or press _F8_. This starts a test run and opens Workflow Debugger instead of stopping the execution
of the Workflow if an error occurs.

When you execute a **Debug Workflow** run, you can call Workflow Debugger by pressing _Pause/Break_
on your keyboard. You can change the configuration of Workflow objects within the Workflow Debugger
and then re-run them or continue from the current position. When the Workflow enters an error state,
Workflow Debugger appears.

![The Workflow Debugger window](/mulesoft/current/en-us/rpa-builder/latest/_images/workflow-debugger-window.png)

<table><tbody><tr><td><i data-value="1"></i><b>1</b></td><td>The first pane in Workflow Debugger shows a condensed view of your Workflow and an arrow indicating which step was the last to execute.</td></tr><tr><td><i data-value="2"></i><b>2</b></td><td>The second pane shows the debug information for the selected action step. The Debug Information panel contains a combination of configuration settings and runtime information relating to action steps already executed.</td></tr></tbody></table>

In this example, the Workflow entered the error state at the Window Wait action step. In the Debug
Information panel, the **Result** section confirms that the window could not be found. Also, in the
**Configuration** section, the **WindowTitle** value is set to `testname`, which caused the error
because no window with that title existed during the execution.

## Workflow Debugger Toolbar

The Workflow Debugger Toolbar contains the following buttons:

- (![The Repeat icon](/mulesoft/current/en-us/rpa-builder/latest/_images/reload-workflow-icon.png)): **Repeat**

  Executes the action step again.

- (![The Edit & Repeat icon](/mulesoft/current/en-us/rpa-builder/latest/_images/edit-and-repeat-icon.png)): **Edit & Repeat**

  Opens the wizard for the last action step executed and enables you to modify its configuration and
  settings to fix the error. The action step then executes again to ensure it works correctly after
  the changes. The Workflow Debugger shows again on completion and you can check whether the **Run
  State** is `OK` or `Error`.

- (![The Continue icon](/mulesoft/current/en-us/rpa-builder/latest/_images/run-process.png)): **Continue**

  Continues the Workflow execution.

  Note that the **Continue with Runstate:** drop-down menu reflects the current **Run State**. You
  can force the state to `Error` or `OK` at this point. For example, if you want to debug the
  _OnError_ part of a Managed Block, set the state to `Error` during the _DoAction_ section which
  subsequently leads to the execution of the _OnError_ section. You can also force the **Run State**
  to `OK` when you want the rest of the Workflow to be executed even though an error occurred.

- (![The Single Step icon](/mulesoft/current/en-us/rpa-builder/latest/_images/step-forward.png)): **Single Step**

  Use this button to execute the Workflow step-by-step.

- (![The Stop icon](/mulesoft/current/en-us/rpa-builder/latest/_images/stop-icon.png)): **Stop**

  Stops the current debugging run and returns to RPA Builder.

Note that you can call the wizard for an action step at any time by double-clicking it.

## Using Breakpoints

Breakpoints enable you to set points in the Workflow where the Workflow Debugger always stops the
execution. You can either set breakpoints before starting a debug run or you can set them within the
Workflow Debugger itself. Any Workflow object can have a breakpoint.

To add a breakpoint to a Workflow object in the Workbench, right-click the object and select **Set
Breakpoint** from the context menu. The breakpoint icon
(![The Breakpoint icon](/mulesoft/current/en-us/rpa-builder/latest/_images/breakpoint-icon.png)) shows next to that element.

![The Workflow window showing a Breakpoint next the to the Window Wait action step](/mulesoft/current/en-us/rpa-builder/latest/_images/breakpoint.png)

To remove the breakpoint, right-click the Workflow object again and select **Delete Breakpoint**
from the context menu.

Setting a breakpoint for an item that contains other action steps (Transaction, Managed Block, etc.)
enables you to repeat that item (and all of its contents) as a complete unit. This is useful when
you are not quite sure of the root cause of an error. You can repeat the surrounding Transaction
until you find out where an error occurs.

You can also set and delete breakpoints directly in the Workflow Debugger by clicking on the bar
that shows before an object:

![The Workflow Debugger showing breakpoints](/mulesoft/current/en-us/rpa-builder/latest/_images/set-breakpoint.png)

RPA Builder saves breakpoints that you have defined in a Workflow along with the Workflow and you
can reuse them at any time. Note that breakpoints only affect debug runs. Actual Workflow executions
ignore breakpoints.

## See Also

- [Running Workflows and Using Workflow Run Results](https://docs.mulesoft.com/rpa-builder/latest/running-workflows-and-using-workflow-run-results)

- [Analyzing Problems with Analysis Packages](https://docs.mulesoft.com/rpa-builder/latest/analyzing-problems-with-analysis-packages)

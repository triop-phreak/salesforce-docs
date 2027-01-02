---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0282ffdffa5f6b654a7d0d3dbbe9bbbd59e4097d5928e0116b546b0c22639549
title: Pause and Inspect Your Flow with Breakpoints
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/breakpoints-concepts.md
canonical_url: https://docs.mulesoft.com/studio/breakpoints-concepts
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ae8a7775cc4fb2c5595f5d60c871cf7c52a28b5a1be64b3433d47fc745dee6ad
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Pause and Inspect Your Flow with Breakpoints

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can add breakpoints to your message processors so that the Studio debugger stops the execution
of your flow at that particular processor. You can later inspect the content of the message as it
exists at that point in the flow.

A breakpoint stops the execution of the flow when the message reaches it. You can also configure a
breakpoint to execute when a specific condition in the message is met, or whenever an error occurs.
See the following types of breakpoints for more details.

## Default Breakpoints

When you add a breakpoint, Studio enables the breakpoint by default.

To add a default breakpoint, right-click a message processor and select **Add Breakpoint**:

![The Add breakpoint option highlighted in the context menu of a flow](/mulesoft/current/en-us/studio/_images/add-breakpoint.png)

To disable the breakpoint, right-click the message processor and select **Disable Breakpoint**:

![The Disable breakpoint option highlighted in the context menu of a flow](/mulesoft/current/en-us/studio/_images/disable-breakpoint.png)

Although you disable the breakpoint, Studio does not delete it. In the canvas, the breakpoint’s
corresponding event processor displays a gray circle instead of a red circle:

![A gray circle shows a disabled breakpoint](/mulesoft/current/en-us/studio/_images/disabled-breakpoint.png)

When you have many breakpoints, you can use the **Mule Breakpoints** view in the **Mule Debug**
perspective. The **Mule Breakpoints** view lists all the message processors that have breakpoints
and indicates with a check mark all the enabled breakpoints. You can select and unselect the check
marks to enable or disable the breakpoints you need:

![The elements of the Mule Breakpoints view in the Mule Debug perspective](/mulesoft/current/en-us/studio/_images/breakpoint-activation.png)

When you run your application in debug mode, Studio stops the flow execution at the breakpoint you
added, enabling you to inspect the message’s content in the **Mule Debugger** view.

## Conditional Breakpoints

A conditional breakpoint activates when a predefined condition evaluates to `true` when Studio
executes the event processor with the breakpoint. You define the condition using a DataWeave
expression.

To add a conditional breakpoint:

1.  Right-click the message processor and select **Add Breakpoint**:

    ![The Add breakpoint option highlighted in the context menu of a flow](/mulesoft/current/en-us/studio/_images/add-breakpoint.png)

2.  In the **Mule Breakpoints** view, select the breakpoint to which you want to add a condition,
    and select **Conditional**:

    ![Set Payload and Conditional elements highlighted In the Mule Breakpoints view](/mulesoft/current/en-us/studio/_images/set-conditional-breakpoint.png)

3.  Enter the condition that must be met to activate the breakpoint.  
    For example, the following expression activates the breakpoint if the method used in the request
    is `GET`:

    ```none
    attributes.method == "GET"
    ```

You can change the condition without stopping the application’s execution.

## Error Breakpoints

Enabling error breakpoints causes any event processor in the application to become a breakpoint if
it throws an error. Studio stops the flow execution whenever an error occurs. The **Mule Debugger**
view displays the content of the message as it exists at that point in the flow that the error
occurred.

Studio enables error breakpoints by default.

You can’t add specific error breakpoints to stop the flow execution when a specific error occurs.

To disable error breakpoints, select the **Disable error breakpoints**
(![Disable error breakpoints icon](/mulesoft/current/en-us/studio/_images/to-set-error-breakpoints-55f71.png)") button in the
**Mule Breakpoints** view:

![Disable error breakpoints button highlighted in the Mule Breakpoints view](/mulesoft/current/en-us/studio/_images/disable-error-breakpoint.png)

## Temporarily Mute Breakpoints

You can activate the **Mute Breakpoints** option in the **Mule Breakpoints** view to temporarily
disable the debugger from stopping at your enabled breakpoints:

![The Mute breakpoints icon highlighted in the Mule Breakpoints view](/mulesoft/current/en-us/studio/_images/mute-breakpoints.png)

By default, muting your breakpoints also disables the error breakpoints. You can configure this
behavior in **Preferences** > **Anypoint Studio** > **Debugger** by unselecting the **Mute
Breakpoints disables Error Breakpoints** check mark:

![The Mute breakpoints disables Error Breakpoints checkbox highlighted in the Anypoint Studio Preferences menu](/mulesoft/current/en-us/studio/_images/mute-disable-error-breakpoints.png)

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9e24fd1b6c3fc999bfb803f4eb0be00979a0142f186f7e60ab8f86a5dcd8abd
title: Copy steps, actions and fields
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_copy_reuse_steps.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_copy_reuse_steps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db36703f53d1a412a9d742872b6081396e716b007674897ba4cf69574a7b7077
description: Copy and reuse steps, actions, and fields across Tableau Prep flows.
---
[Skip to main content](#main-content)

# Copy steps, actions and fields

**Note**: Starting in version 2020.4.1, you can now create and edit flows in Tableau Server and Tableau Cloud. The content in this topic applies to all platforms, unless specifically noted. For more information about authoring flows on the web, see **Tableau Prep on the Web** in the [Tableau Server](https://help.tableau.com/current/server/en-us/prep_web_auth.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_web_auth.htm) help.

When cleaning your data you often perform the same cleaning operations or actions over and over throughout your flow. To help make cleaning and shaping your data more efficient, you can copy and paste operations or actions throughout your flow, or even copy selected steps or groups and save them so you can perform cleaning operations or actions once, then reuse it where you need it. You can even duplicate fields to experiment with different cleaning operations.

For more information about creating groups in your flow, see [Group steps](https://help.tableau.com/current/prep/en-us/prep_build_flow.htm#group_steps).

## Copy and paste steps

Copy one or more steps to use them in another area of the same flow. This option is not available for Input steps that include a union in the input step.

1. In the Flow pane, select one or more steps or group in the flow.
2. Right-click or Ctrl-click (MacOS) on the selected step, then select Copy.
    
    ![The right-click menu for a step in a Tableau Prep flow pane with the Copy option highlighted.](/tableau/current/en-us/prep/en-us/Img/prep_copy1.png)
3. To paste the copied steps do one of the following:
    
    - Hover over a step or flow line until the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon appears, then click the icon and select Paste from the menu.
    - Right-click or Ctrl-click (MacOS) in any whitespace in the canvas and click Paste.
    
    ![The Paste option when creating a flow.](/tableau/current/en-us/prep/en-us/Img/prep_paste1.png)
4. If you pasted the steps in the flow whitespace, drag and drop the steps to where you want to place them in the flow. If adding steps to the end of a flow step, the steps are automatically added to the end of the step. If inserting steps between existing flow steps, move the steps where you want them in the flow and fix any errors.
    
    You can remove flow lines or move steps around if needed. For example to connect a step to the copied steps, remove the existing flow line if there is one, then drag the existing step to the new step and drop on Add.
    
    ![Flow lines being removed.](/tableau/current/en-us/prep/en-us/Img/prep_paste_fix.png)
    
    For more information about organizing your flow, see [Reorganize the layout of your flow](https://help.tableau.com/current/prep/en-us/prep_build_flow.htm#move_steps) .

## Copy and paste cleaning operations

You can copy and paste cleaning operations in the same flow to reuse your actions using one of the following options:

- Copy an operation from the Changes pane in one step and paste it in the Changes pane for the same step or another step to apply that same operation in that step.
- Drag and drop an operation from the Changes pane and drop it to other fields in the Profile pane for that step to apply that operation to multiple fields. This option is not available for operations that impact multiple fields, such as calculated fields.

To copy and paste a change in a step to the same step or another step, do the following:

1. In the Changes pane select the change you want to copy.
2. Right-click or Ctrl-click (MacOS) on the change item, then select Copy from the menu.
    
    ![The right-click menu in the Changes pane with the Copy option highlighted.](/tableau/current/en-us/prep/en-us/Img/prep_copy_changes1.png)
3. In the Changes pane where you want to past the change right-click or Ctrl-click (MacOS) and select Paste. Select the change and click on Edit to make any adjustments as needed.
    
    ![The Changes pane showing the option to Paste.](/tableau/current/en-us/prep/en-us/Img/prep_paste_change1.png)

To drag and drop a change to other fields in the step do the following:

1. In the Changes pane select the change you want to copy.
2. Drag the change over the field where you want to apply it and drop it. Repeat this action as needed.
    
    ![A screen showing that a bar chart can be dragged to and dropped.](/tableau/current/en-us/prep/en-us/Img/prep_paste_change_drag.png)

## Copy fields

Starting in Tableau Prep Builder version 2019.2.3 and later and on the web, if you wanted to experiment with your cleaning operations on a field but don't want to change the original data, you can copy your fields .

1. In the profile pane, data grid, results pane, or list view, select the field you want to copy.
2. From the More options menu, select Duplicate Field.
    
    ![The Duplicate Field menu option on the More options menu on a profile card in the flow.](/tableau/current/en-us/prep/en-us/Img/prep_duplicate_field.png)

A new field is created with the same name and a modifier. For example, "Ship Date -1".

![The results of the Duplicate Field option showing the new field "Ship Date -1" created.](/tableau/current/en-us/prep/en-us/Img/prep_duplicate_field2.png)

## Create reusable flow steps

_Supported in Tableau Prep Builder version 2019.3.2 and later._

**Note**: Reusable flow steps can't be created on the web, but you can use them in your web flows. Reusable steps that include file-based input steps are not yet supported on the web.

If you commonly perform the same actions over and over again with your data and you want to apply these same steps in other flows, in Tableau Prep Builder version 2019.3.2 and later, you can select one or more flow steps or groups and their associated actions or the entire flow and save it locally to a file on your computer. You can also or publish it to Tableau Server or Tableau Cloud to share with others.

When the flow steps are published to your server, a Saved Steps tag is automatically added so you can easily search and find them when adding them to your flows.

Starting in version 2022.1.1 you can create reusable steps that include parameters. When the steps are saved, the parameter is converted to a static value using the parameter's Current value. For more information about using parameters in flows see [Create and Use Parameters in Flows](https://help.tableau.com/current/prep/en-us/prep_parameters.htm).

### Create reusable steps

1. Select one or more steps.
2. Right-click or Ctrl-click (MacOS) on a selected step and select Save Steps as Flow.
    
    ![A flow diagram that shows the ability to save steps as a flow or publish to a server.](/tableau/current/en-us/prep/en-us/Img/prep_saved_steps_menu.png)
3. Select Save to File to save the flow locally or Publish to Server to publish the flow to Tableau Server or Tableau Cloud.
4. If you publish the flow to Tableau Server or Tableau Cloud, sign into your server if needed, then complete the fields in the Publish Flow dialog then click Publish.
    
    ![The Publish Flow to Tableau Server dialog box.](/tableau/current/en-us/prep/en-us/Img/prep_saved_steps_publish.png)

### Insert reusable steps in a flow

1. Open a flow.
2. In the flow pane, do one of the following:
    
    - Hover over a step or flow line until the plus ![A button with a plus sign.](/tableau/current/en-us/prep/en-us/Img/prep_addicon.png) icon appears, then click the icon and select Insert Flow.
    - In the white area of the canvas, right-click or Ctrl-click (MacOS) and click Insert Flow or click Edit > Insert Flow from the top menu.<table style="width: 100%;">
                            <colgroup><col style="width: 393px;">
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <th>Flow Step menu </th>
                                    <th>Canvas menu </th>
                                </tr>
                                <tr>
                                    <td>
                                        <img src="https://help.tableau.com/current/prep/en-us/Img/prep_flow_menu.png" alt="The Plus menu in the Flow canvas.">
                                    </td>
                                    <td>
                                        <p>
                                            <img src="https://help.tableau.com/current/prep/en-us/Img/prep_saved_steps_add.png" alt="A flow for order processing showing the Insert Flow menu.">
                                        </p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
3. In the Add Flow dialog, select from flows saved to either your local file or your server, then click Add. The list of flows is automatically filtered to show flows tagged with Saved Steps. To insert other flows, change the Flow Type to All Flows.
    
    In Tableau Prep Builder version 2019.4.2 and later and on the web, you can click View Flow to open and view the published flow in the server you are signed into.
    
    ![The Add Flow dialog box.](/tableau/current/en-us/prep/en-us/Img/prep_saved_steps_insert.png)
4. The flow is added to the flow pane. If adding a flow to the end of a flow step, the flow steps are automatically added to the end of the step. If inserting flow steps between existing flow steps, move the steps where you want them in the flow and fix any errors.
    
    ![A flow that contains some error flags.](/tableau/current/en-us/prep/en-us/Img/prep_saved_steps_add2.png)
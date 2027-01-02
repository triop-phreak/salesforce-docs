---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 705044f517935cb696bc36bddf1580385c44d3bd84daede1b9ee8cdfb31df222
title: Integrate External Actions
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/public/desktop/external_actions.md
canonical_url: https://help.tableau.com/current/public/desktop/en-gb/external_actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b537275c2e07e41c7db5b1101f07bc91562a15ff9eb4683e07beb72835c47431
description: Integrate external actions to trigger Salesforce Flow workflows from Tableau dashboards.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Integrate External Actions

**Note:** External Actions in Tableau rely on functionality provided by Salesforce Flow. The feature sends your selected data to Salesforce Flow, which runs on separate Salesforce infrastructure. Use of Salesforce Flow and other Salesforce products and services is subject to your agreement with Salesforce.

After seeing and understanding your data in Tableau, what’s next? Typically, taking action from data insights involves pivoting from one application to another, often copying and pasting data and losing context along the way. With the Tableau External Actions feature, you can create and interact with data-driven workflows directly from Tableau dashboards and automate your next steps using Salesforce Flow.

## About Salesforce Flow

If you’re not familiar with [Salesforce Flow](https://help.salesforce.com/s/articleView?language=en_US&id=sf.flow_concepts.htm&type=5), it’s a no-code tool that provides time-saving process automations. A flow is a component of Salesforce Flow that collects data and performs actions in your Salesforce org. There are several [flow types available in Salesforce Flow](https://help.salesforce.com/s/articleView?id=sf.flow_concepts_type.htm&type=5), but External Actions workflows in Tableau are only compatible with auto-launched flows.

**Note:** To learn more about flows, check out [Build Flows with Flow Builder](https://trailhead.salesforce.com/en/content/learn/trails/build-flows-with-flow-builder) on Trailhead.

## How External Actions work

![Dashboard with mark selected and workflow button in available state with arrow indicating transmission of data to Salesforce Flow](/tableau/current/en-gb/public/desktop/en-gb/Img/workflow_overview_callouts.png)

When an External Actions workflow is configured for a viz on a Tableau dashboard, a customised button appears on the corresponding viz in an unavailable (greyed out) state. When you select a relevant mark on the viz (1), the button becomes available. Then, when you click the button (2), data from the selected mark is sent directly to a flow that was built and configured in [Salesforce Flow](https://help.salesforce.com/s/articleView?language=en_US&id=sf.flow_concepts.htm&type=5) (3).

As the author of an External Actions workflow, you determine:

- Which flow the data is sent to
- Which dashboard the data comes from
- The text and appearance of the dashboard button that triggers the workflow

**Note:** You can add multiple External Actions workflows to a dashboard, but each of the corresponding flows must be deployed in the same Salesforce org.

## Ways to use External Actions workflows

There are endless ways to use External Actions workflows to automate existing processes in your organisation. For example, think of the effort saved by a workflow that lets accounting team members send customer invoices directly from the same dashboard they use to track unpaid orders. Or maybe you’re looking for ways to streamline your support team’s case management. A workflow that lets support team members escalate cases directly from the dashboard they use to track cases could be a significant time-saver. External Actions workflows help keep users in the flow of work, and enables your organisation to benefit from increased efficiencies.

When you create an External Actions workflow, you’re essentially building a bridge that connects any type of data source in Tableau with a flow at Salesforce. Your data source doesn’t need to be connected to a Salesforce database because the workflow itself creates that connection. This is particularly useful when there are multiple groups using separate data sources to complete different steps of the same process.

For example, think about the different teams and tools involved when a customer places an order on an e-commerce site. E-commerce sales reps might use Salesforce to track the sale while supply chain managers use a supply chain management tool to deduct the purchased item from overall product inventory. Support teams that help the customer troubleshoot any issues that arise when they receive their product might be logged in Salesforce or analysed in a Tableau dashboard. With an External Actions workflow, you can connect all of this data from each of these teams to streamline processes and even automate some of the existing steps.

## Best practices for External Actions workflow authors

**Important:** Dashboard authors using the External Actions feature to connect dashboard data with flows built in Salesforce Flow should closely collaborate with the Salesforce admins and architects who created the flows.

Flows built in Salesforce Flow are sophisticated business automation programs. Although your organisation can greatly benefit from these automations, it’s important to understand how flows work before deploying External Actions workflows that use them. Be sure to complete the [Salesforce Flow training on Trailhead](#https://trailhead.salesforce.com/content/learn/modules/business_process_automation) and review the [Flows documentation](https://help.salesforce.com/s/articleView?id=sf.flow.htm). Consider [Flow Best Practices](https://help.salesforce.com/s/articleView?id=sf.flow_prep_bestpractices.htm&type=5&language=en_US) in your design, and keep [Flow Limits and Considerations](https://help.salesforce.com/s/articleView?id=sf.flow_considerations.htm&type=5) in mind.

**Note:** There are several [flow types](https://help.salesforce.com/s/articleView?id=sf.flow_concepts_type.htm&type=5) available in Salesforce Flow, but External Actions workflows are only compatible with auto-launched flows.

External Actions workflows must be carefully implemented to align with the architectural constraints of flows built in Salesforce Flow. Flows are powerful, but they can also be resource-intensive and complex. There are potential licensing, execution throttling and concurrency issues to consider, and database read/write limits that must be evaluated and tested.

There are also important security considerations related to flows. Users with the Manage Flows permission can view and change all data and resources in the corresponding Salesforce org. Users with the Run Flows permission can run nearly any active flow in the Salesforce org. To restrict access to only those users who require it (such as dashboard authors and workflow users), your Salesforce admin can enable the override default behaviour setting for a flow. For more information, see [How Does Flow Security Work?](https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&type=5)

Dashboard authors who are creating External Actions workflows should communicate with their Salesforce admins before implementing workflows to prevent undesired results.

## Create a workflow

Before creating an External Actions workflow, dashboard authors should collaborate with their Salesforce admins to find or create a flow that meets their needs. For example, perhaps your goal is to help your accounting team send invoices directly from an unpaid orders dashboard. To accomplish this goal, you need a flow that can retrieve the customer contact information and order details from the dashboard and populate the invoices.

After you decide which flow to use, the next step is identifying a dashboard to connect it to. It’s likely that your users are already interacting with an existing dashboard that would work well. However, if necessary, you can [create a new dashboard](https://help.tableau.com/current/pro/desktop/en-gb/dashboards_create.htm).

With the right flow and the right dashboard in mind, it’s time to think about the compatibility of the data types in the dashboard with the flow’s required input fields (known as variables). For example, your unpaid orders dashboard must contain a viz with all of the relevant order details needed to send customer invoices. These details might include information such as order date, customer name and contact information, item descriptions and amounts, and payment amount due.

When your dashboard contains all of the required components, add the Workflow object:

1. In a Tableau workbook, open an existing dashboard or [create a new one](https://help.tableau.com/current/pro/desktop/en-gb/dashboards_create.htm).
2. From the Objects section of the Dashboard pane, drag Workflow to a viz in the dashboard.  
    ![Objects section of Dashboard pane with a spotlight on the Workflow object and a right-facing arrow indicating dragging the object to the dashboard ](/tableau/current/en-gb/public/desktop/en-gb/Img/workflow_object_arrow_spotlight_sm.png)
3. When prompted, enter your log-in credentials for the Salesforce org associated with your flow.  
    
    **Note:** When users access the dashboard where you set up your workflow, they must enter their Salesforce credentials. If their Salesforce credentials expire while viewing the dashboard, they're prompted to reauthenticate.
4. Click Configure Workflow.
5. In the Add Workflow dialog, search for a flow by flow name or flow author.
6. Select a flow to view its details, including the required inputs (Salesforce variables) it needs from the viz. Click Back to select a different flow, or click Next to continue.
7. From the Select Sheet drop-down, select a sheet (worksheet, dashboard or story) that contains the marks your users will select and send to the flow.  
    
    **Note:** Be sure to select a sheet that has marks with the encoded fields you want to map to the flow’s required inputs. For example, if you want to map the `forecast_revenue` variable in the flow to the `SUM(Sales)` field in Tableau, you must select a sheet with marks that are encoded with the `Sum(Sales)` field.
8. Click Next.
9. For each of the flow's required inputs (Salesforce variables), select an appropriate field from the Tableau sheet you chose in the Select Sheet step.  
    
    **Note:** For each input, the data type of the Salesforce variable and Tableau field must match.
10. Click Next.
11. Configure the appearance of the button that users click to trigger the External Actions workflow. Specify a button title, background colour and border colour. Check the preview to confirm the button's appearance.

**Note:** Remember that users must select a mark from the viz that you chose in the Select Sheet step. Until a mark is selected, the button isn't available. Consider adding guiding text to the dashboard so that users know exactly what viz to interact with and what will happen when they click the button.

13. Click Done to create the workflow and add the corresponding button to the viz in the dashboard.

## Use a workflow

To get started as a workflow user, open the dashboard where your dashboard author has added a workflow. You can confirm that a workflow is available if a workflow button displays. The dashboard author customizes the name and format of the button, and it should clearly indicate the action triggered when you click it (such as "Send Data" or "Update Record"). Select a relevant mark from a viz in the dashboard, and then click the button to start the workflow.

![GIF showing selection of a mark in a Tableau dashboard, followed by clicking of workflow button and concluding with Success message](/tableau/current/en-gb/public/desktop/en-gb/Img/workflow_dash_button_success.gif)

Clicking the workflow button triggers the transmission of data, and the mark you select determines what data is sent. For that reason, the button is unavailable (greyed out) until you select a mark. If you’ve selected a mark but the button is still unavailable, verify that you’ve selected a mark on a valid viz for the workflow. If you aren’t sure which vizzes are valid, check with the dashboard author.

Depending on their configuration, some workflows might be long-running operations that aren't completed immediately. If you’re unable to determine whether the workflow you selected is working as expected, check with the dashboard author or your Salesforce admin.

## Troubleshoot a workflow

For help resolving issues with an External Actions workflow, see the following troubleshooting guidance.

### Access issues

- **For dashboard authors using Tableau Desktop:** If the Workflow object doesn’t appear in the Objects section of the Dashboard pane, confirm that you’re signed in to a Tableau Server or Tableau Cloud site. If you aren’t signed in, you won’t be able to access the Workflow extension.
- **For dashboard authors:** If the Workflow object doesn’t appear in the Objects section of the Dashboard pane, check with your Tableau admin to ensure that the extension is turned on.
- **For all users:**
    - If your Salesforce admin hasn’t created a connected app, the External Actions feature won’t work. Ask your Salesforce admin to [create a connected app](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm&type=5) in Salesforce for Tableau Server.
    - If you’re unable to click a workflow button that displays on a dashboard, confirm that you’ve selected a mark on a valid viz for the workflow. If you aren’t sure which vizzes are valid, check with the dashboard author.

### Authentication issues

- **For Tableau Cloud or Tableau Server users:** Refresh the dashboard in your browser.
- **For all users:** Confirm that you’ve signed in to the Salesforce org where the External Actions workflow was added. If necessary, check with your dashboard author to confirm the correct Salesforce org.

### Error messages

| Error Message | Explanation and Resolution |
| --- | --- |
| Workflow is turned off on this site. For more information, contact your Tableau administrator. | Your Tableau admin has turned off the Workflow dashboard extension for your site, so it isn't available for your use. Contact your Tableau admin to discuss turning on access to the extension. |
| Workflow isn’t supported by Tableau Reader | The Workflow dashboard extension and External Actions feature can only be used to send data to a flow using [Tableau Cloud](https://www.tableau.com/en-gb/products/cloud-bi), [Tableau Desktop](https://www.tableau.com/en-gb/products/desktop) or [Tableau Server](https://www.tableau.com/en-gb/products/server) versions 2022.3 and later. |
| Flow contains one or more unsupported data types. Go back to select a different flow, or contact your Salesforce Flow administrator to remove unsupported data types from this flow. | The selected flow requires a data type input that isn't available in Tableau dashboards or is otherwise incompatible with External Actions workflows. Select a different flow if a suitable alternative exists, or check with your Salesforce admin for next steps. |
| One or more data type mismatches exist in the mapping of input fields. | The data type for one or more of the dashboard values mapped to the input variable fields aren’t identical.  
  
For example, the flow might require a numeric variable for Revenue, but the mapped value from the dashboard was a text string. Depending on your scenario, you have two options to fix this. You can [change the data type](https://help.tableau.com/current/pro/desktop/en-gb/datafields_typesandroles_datatypes.htm) of the Revenue field in Tableau from a text string to a numerical value. Or, you edit the workflow configuration to map a different field from the dashboard that has a numerical data type. |
| Unable to submit data to Salesforce Flow. | An unknown error occurred while the External Actions workflow attempted to send data from the dashboard to the flow. Contact your dashboard author to troubleshoot. |
| Error occurred: <exception code>. Contact your Salesforce Flow administrator. | The [flow interview](https://help.salesforce.com/s/articleView?id=sf.flow_interviews.htm&type=5) (running instance of the flow) failed. Share the exception code with your Salesforce admin so they can find the corresponding [error email](https://help.salesforce.com/s/articleView?id=sf.flow_troubleshoot_email.htm&type=5) and troubleshoot accordingly. |
| Workflow failed. Contact your Salesforce Flow administrator. | The data from the selected mark in the dashboard was sent to the flow, but there was an issue in translating that data to the flow. Contact your Salesforce admin to troubleshoot. |
| Unable to submit data to flow. Contact your workflow author. | The data from the selected mark in the dashboard wasn't sent to the flow. Contact your dashboard author to troubleshoot. |

### Flow issues

- Some flows run asynchronously, so you may not immediately know whether a flow that’s part of an External Actions workflow ran successfully. At times, a flow might fail and rollback changes without immediately providing detailed feedback. However, when a flow fails, a detailed error email is sent to the workflow user, dashboard author and Salesforce admin. Workflow users should contact their dashboard authors when they receive a flow [error email](https://help.salesforce.com/s/articleView?id=sf.flow_troubleshoot_email.htm&type=5). Dashboard authors and Salesforce admins can then work together to troubleshoot and resolve the error. For more information on troubleshooting flow issues, see [Troubleshoot Flows](https://help.salesforce.com/s/articleView?id=sf.flow_troubleshoot.htm&type=5).

### Licensing issues

- **For dashboard authors:** On the Tableau side, no special permissions are required to add a workflow to a dashboard (as long as External Actions are enabled for the site). On the Salesforce side, you’ll need the [Manage Flows permission](https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&type=5) added to your Salesforce profile.
- **For workflow users:** On the Tableau side, any user who can access a dashboard with a workflow can run it. From the Salesforce side, you’ll need the [Run Flows permission](https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&type=5) added to your Salesforce profile.

## Turn External Actions On or Off

In Tableau 2022.3 and later, the External Actions feature is turned on by default. For more information on how Tableau admins can configure org-wide access to Tableau External Actions, see [Configure External Actions Workflow Integration](https://help.tableau.com/current/server/en-gb/external_actions_admin.htm).
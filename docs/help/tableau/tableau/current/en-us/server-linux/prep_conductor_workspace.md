---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 22a7420ab736c5870a89f71aa9cbc67d462adb4b9b2d257744a7288db5be9a9c
title: About the Flow Workspace
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/prep_conductor_workspace.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/prep_conductor_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f67e27a6f4d0f51587a13f1559fbd52af206fc9c19da3b6504cec6524e492979
description: Understand the flow workspace pages for managing flows on the web.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Skip to main content](#main-content)

# About the Flow Workspace

After you publish your flow you can schedule tasks or linked tasks (version 2021.3 and later) in Tableau Server to automatically run your flows on a regular basis to keep your output data fresh. You can also run your flows manually at any time (no Data Management required).

Tableau Prep Conductor leverages much of the same functionality for managing flows that you might see when managing workbooks or data sources from Tableau Desktop in Tableau Server . For example, just like extract refreshes, scheduled flow tasks and on-demand flow runs are queued as background tasks. But when it comes to working with flows, there are a few differences.

## Flow Overview page

The flow Overview page is the main landing page where you can view data about your flow and schedule, monitor, and maintain the flow. If you don't have the Data Management, you will have different options.

Open the flow Overview page by clicking on a flow in your list. You can navigate there from Content > Explore > All Flows or by opening the project that contains your flows.

![The Tableau Prep Flow Overview page.](/tableau/current/en-us/server-linux/en-us/Img/prep_parameters_flow_overview.png)

1. The header lists the name of the flow, the flow owner and the date that the flow was last modified. Starting in version 2020.4, click Edit to edit existing flows.
    
    Add a flow to your favorites, or from the More actions![The More Options menu option represented by 3 dots.](/tableau/current/en-us/server-linux/en-us/Img/prep_server_rmoremenu.png)menu you can also edit, run, download the flow, set permissions, change the flow owner, restore previous flow versions, and more.
2. View and edit the flow description and set tags to help others find the flows they are looking for.
3. View the output steps for a flow along with any parameters applied to the flow (version 2021.4 and later), the status of the last update, any schedule the output is assigned to, and any errors from the last flow run. You can also click the Run ![The Run Flow button shown as a right facing arrow point in a circle.](/tableau/current/en-us/server-linux/en-us/Img/prep_server_run_button.png)button to run all output steps or individual output steps on-demand.
    
    <table style="width: 100%;" class="simple-table">
                            <colgroup><col>
                            <col>
                            </colgroup><tbody>
                                <tr>
                                    <td><span class="uicontrol">Parameters</span>
                                    </td>
                                    <td>
                                        <p>If the flow includes user parameters, the parameter value last run in the flow is shown and you can see all generated outputs in the <span class="uicontrol">Output</span> column. When the flow is run, you'll be prompted to enter the parameter values.</p>
                                        <p>System parameters (version 2023.2 and later) are automatically generated at flow run time and the type of system parameter is shown in the <span class="uicontrol">Parameters</span> column. To see the last system parameter value applied to the flow, edit the flow.</p>
                                        <p>For more information about using parameters in flows, see <a href="https://help.tableau.com/current/prep/en-us/prep_parameters.htm" target="_blank">Create and Use Parameters in Flows</a> in the Tableau Prep help.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><span class="uicontrol">Status</span>
                                    </td>
                                    <td>After a flow has run successfully, outputs that are data sources become links that you can click 					to open the <span class="uicontrol">Data Source</span> page to view more information about the data source or 					edit the flow input connection.</td>
                                </tr>
                                <tr>
                                    <td><span class="uicontrol">Schedule</span>
                                    </td>
                                    <td>
                                        <p>In the <span class="uicontrol">Schedule</span> field, view the scheduled tasks that the output step is assigned to. A flow output can be assigned to one or more tasks.</p>
                                        <p>If no schedule has been assigned yet, click <span class="uicontrol">Create new task</span> to add the output step to a schedule. To immediately run the flow to update a specific output step, click the <span class="uicontrol">Run</span><img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_server_run_button.png" alt="The Run Flow button shown as a right facing arrow point in a circle.">button on the left-hand side of the row.</p>
                                    </td>
                                </tr>
                                <tr>
                                    <td><span class="uicontrol">Errors</span>
                                    </td>
                                    <td>
                                        <p>If the flow has errors, the flow run will fail. Connectivity errors can be resolved directly by navigating to the <span class="uicontrol">Connections</span> tab for the flow and editing the input connections.</p>
                                        <p>To resolve any other flow errors, edit the flow then republish it and try running the flow again. If you are using an earlier version of Tableau Prep Builder, from the <span class="uicontrol">More actions</span><img src="https://help.tableau.com/current/server-linux/en-us/Img/prep_server_rmoremenu.png" alt="The More Options menu option represented by 3 dots.">menu, you can also download and open the flow in Tableau Prep Builder, then republish it and try running the flow again.</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
4. View an image of the flow.

### Flow Overview page without the Data Management

If you don't have the Data Management installed on your server, you can still publish flows to Tableau Server , but you will see fewer options to manage your flow.

![Tableau Prep connections.](/tableau/current/en-us/server-linux/en-us/Img/prep_webauth_no_dm_addon.png)

## Flow Connections page

View both the input and output locations for a flow, connection types, authentication settings, input and output steps and any connectivity errors. You can set authentication settings when publishing a flow. For more information, see [Publish a Flow](https://help.tableau.com/current/prep/en-us/prep_conductor_publish_flow.htm).

For database input types, click the More actions![The More Options menu option represented by 3 dots.](/tableau/current/en-us/server-linux/en-us/Img/prep_server_rmoremenu.png) menu for an input connection to edit the connection and change the server name, port, user name and password.

![A table of connection types and their sources in Tableau Prep.](/tableau/current/en-us/server-linux/en-us/Img/prep_serverconnections.png)

## Flow Scheduled Tasks page (Data Management required)

View any schedules that the flow is assigned to, the outputs that are included in those schedules, and any parameters applied to the flow (version 2021.4 and later). As an administrator, you can click the schedule link to open the Schedules page and see a list of flows that are assigned to that schedule. For more information about assigning flows to a schedule, see Schedule Flow Tasks in the [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_conductor_online_schedule_flow_task.htm) or [Tableau Server](https://help.tableau.com/current/server/en-us/prep_conductor_schedule_flow_task.htm) help.

To view the outputs on a schedule or the tasks assigned to a linked task (version 2021.3 and later), click the links in the Schedule type column.

You can also add new tasks or manage existing ones from this page. To take action on an existing task, select the check box on a task card then click the Actions drop-down menu to run, edit, or delete the task.

If the flow fails to run after a configured number of consecutive attempts, the flow is automatically suspended.

You can see that status on the Overview tab as well as this tab. You can resume suspended tasks from this menu.

For information about how to set the threshold for suspended flow tasks, see [Step 5: Optional Server Configurations](https://help.tableau.com/current/server/en-us/prep_conductor_config_server_optional.htm). For more information about suspended flow tasks, see [View and resolve errors](https://help.tableau.com/current/server-linux/en-us/prep_conductor_monitor_flow.htm#View_Errors).

**Note**: The Scheduled Tasks page for flows was redesigned in version 2021.3. Your view may look different depending on your server version.

![The Flow page with the Scheduled Tasks tab selected](/tableau/current/en-us/server-linux/en-us/Img/prep_parameters_scheduled_tasks.png)

## Schedules page

On the Schedules page, you can view the flows assigned to a schedule and the details about the flow runs. If the schedule includes linked tasks (version 2021.3 and later) the number of flows included in the linked tasks is shown.

You can run the schedule on-demand and run all flows assigned to it. You can also select one or more flows, then use the Actions menu to change the flow schedule or priority, delete selected flows from the schedule or resume suspended flows.

For information about how to set up a schedule, see [Step 3: Create Schedules for Flow Tasks](https://help.tableau.com/current/server/en-us/prep_conductor_create_schedule_definitions.htm).

![A table that shows flow details, including priority, status, last run, next scheduled run, and errors.](/tableau/current/en-us/server-linux/en-us/Img/prep_server_schedules_page.png)

## Flow Run History (Data Management required)

See, search, and sort through a list of historical runs for a flow. This page also includes details about the flow run such as run type, parameter values applied to flows included in each flow run (version 2021.4 and later), duration and number of rows that were generated.

If the flow output has an error, hover over the error to view the messages. If applicable, click the Go to Connections link in the error message to navigate to the Connections page to fix connectivity errors. You can also edit the flow directly to fix any errors, or click Download the flow to download and fix flow errors in Tableau Prep Builder, then republish the flow to continue to manage it using Tableau Prep Conductor.

**Note**: The run history for a flow will persist unless the flow is deleted.

![The Run History tab is chosen, and the Errors column displays a message about the errors.](/tableau/current/en-us/server-linux/en-us/Img/prep_parameters_run_history.png)

## Flow Revision History

If you need to revert a flow to a previous version, from the More actions![The More Options menu option represented by 3 dots.](/tableau/current/en-us/server-linux/en-us/Img/prep_server_rmoremenu.png) menu for the flow, select Revision History. On the Revision History dialog, select the flow version from the list that you want to revert to.

![A table of Revision History with the option to restore a revision.](/tableau/current/en-us/server-linux/en-us/Img/prep_server_revisionhistory.png)

## Who can do this

Server Administrators can activate Data Management license keys.

Server administrators can enable Tableau Prep Conductor.

Creators can create, edit, and run flows manually. If the Data Management is installed, creators can run flows on a schedule.
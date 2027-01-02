---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4617c5fcf49ad1cf13e52f496b7ea4f117ea1c4da7dc5e9a3797f50096e12715
title: Schedule Flow Tasks
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/prep_conductor_schedule_flow_task.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/prep_conductor_schedule_flow_task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b78059e1e7aed94401edb1fd40d5f1ed3a9931795ef6b21385a603c38a8dde6c
description: Schedule flow tasks and linked tasks on Tableau Cloud or Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Schedule Flow Tasks

**Note**:Flows can be scheduled to run on Tableau Cloud or Tableau Server using Tableau Prep Conductor. Prep Conductor is licensed through Data Management on a per deployment basis. After you purchase and license Data Management, you must enable Prep Conductor.  
Starting in version 2020.4.1, you no longer need the Data Management licence to publish flows to the web. As a Creator, you can also create and edit flows directly on your server. For more information authoring flows on the web, see [Tableau Prep on the Web](https://help.tableau.com/current/server-linux/en-gb/prep_web_auth.htm).  

> [!IMPORTANT]
> 
> **Note**: With the 2024.1 release, changes were introduced for flow schedules on Tableau Cloud. The Schedules tab on the left navigation pane has been removed, and users with permissions to schedule flow tasks can now create custom schedules directly from the flows Scheduled Tasks tab.

To schedule flows to run at a specific time or on a recurring basis you can create scheduled tasks. Scheduled tasks rely on pre-configured schedules. Schedules are created by the System Administrator. For information about how to create schedules on Tableau Server, see [Step 3: Create Schedules for Flow Tasks](https://help.tableau.com/current/server/en-gb/prep_conductor_create_schedule_definitions.htm) in the Tableau Server help. Scheduled tasks are run based on the priority specified in the schedule. Only administrators can change a schedule priority. For more information, see [How Scheduled Server Jobs are Prioritised](https://help.tableau.com/current/server/en-gb/task_prioritization.htm).

Starting in version 2021.3, you can link flow runs together when scheduling tasks to run flows one after the other. For more information, see [Schedule linked tasks](#linked_tasks) in this topic.

Starting in version 2022.1, you can also run linked tasks via the REST API using the new flow methods Query Linked Tasks, Query Single Linked Tasks and Run Linked Task Now. For more information, see [Flow Methods](https://help.tableau.com/current/api/rest_api/en-gb/REST/rest_api_ref_flow.htm) in the Tableau REST API help.

**Running flows that include parameters**

Starting in version 2021.4, you can include user parameters in your flows to make flows more dynamic. When the flow runs, you are prompted to enter your parameter values. When setting up flows on a schedule, you specify parameter values at that time.

You must specify the parameter values for any required parameters. For optional parameters, you can enter those values as well, or accept the current (default) value for the parameter. For more information about running flows with parameters, see [Run flows on a schedule](https://help.tableau.com/current/prep/en-gb/prep_parameters.htm#run-flow-schedule) in the Tableau Prep help.

Starting in Tableau Prep Builder and Tableau Cloud version 2023.2, you can apply date or time system parameters to flow output names for file and published data source output types. The start time is automatically added to the flow output name.

**Note**: Your administrator must enable the Flow Parameter server and site settings on your server before you can run flows that include parameters in Tableau Server or Tableau Cloud. For more information, see **Create and Interact with Flows on the Web** in the [Tableau Server](https://help.tableau.com/current/server/en-gb/web_author_flows.htm#flow-parameters) or [Tableau Cloud](https://help.tableau.com/current/online/en-gb/web_author_flows.htm#flow-parameters) help.

## Schedule a flow task

1. Do one of the following:
    - (version 2022.1 and later) From the Explore page, in List view, in the Actions menu, select Schedule Flow > Single Task. If you select a flow in the list, you can also use the top Actions menu.
        
        ![Schedule a flow for a single task on the Explore tab.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_schedule_tasks_explore.jpg)
    - From the Overview page for the flow, **Scheduled Tasks** tab, click **New Task** or click on the drop-down and select Single Task.
        
        ![Schedule a flow for a single task on the Scheduled Tasks tab.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_schedule_tasks_overview.jpg)
        
        If the output step isn't assigned to a task, you can also create a new task from the Overview page. On that page, in the Schedules field, click Create new task.
2. In the **New Task** dialog, on the Single Task (New Task in prior releases) tab, select a schedule from the drop-down list.
    
    ![A dropdown menu of scheduling options for a new task.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_server_newtask2.png)
3. Select one of the following options:
    
    - Automatically include all output steps for this flow:(default) Select this option to include all current and future output steps for this flow in the scheduled task. As new output steps are added to the flow over time, they are automatically included in the schedule when it runs.
    - Select the output steps to include in this task: Select this option and manually select the output steps to include in this scheduled task. 
        
        To include all output steps in the flow task, tick the box next to Output Steps. This area can't be edited if the Automatically include all output steps for this flow radio button is selected. Select the other radio button to enable this section.
    
    ![A form to create a task that lists output steps, names, locations and refresh types.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_server_newtask.png)
4. (version 2020.2.1 and later) Select a Refresh Type. For more information about these settings, see [Refresh Flow Data Using Incremental Refresh](https://help.tableau.com/current/prep/en-gb/prep_incremental_refresh.htm).
    
    **Note**: Starting in version 2020.2.1 and later, if one input is configured to use incremental refresh and it is associated with multiple outputs, those outputs must be run together and must use the same refresh type. Otherwise, the flow will fail.
    
    - Full refresh (default): Refresh all data and create or append data to your table based on the flow output setting.
    - Incremental refresh: Refresh only the new rows and create or append data to your table based on the flow output setting. The incremental refresh option is only available when the flow is configured to use this refresh type.
        
        **Note**: Tableau Prep Conductor runs a full refresh for all outputs regardless of the run option you select if no existing output is found. Subsequent flow runs will use the incremental refresh process and retrieve and process only your new rows unless incremental refresh configuration data is missing or the existing output is removed.
        
        ![New Task menu with Full Refresh selected from a Refresh Type dropdown. ](/tableau/current/en-gb/server-linux/en-gb/Img/prep_incremental_server_task.png)
5. (optional) If you are the flow owner, select Send email when done to notify users when the flow is successful. For more information about how to send email notifications on flow runs, see [Notify Users of Successful Flow Runs](https://help.tableau.com/current/server-linux/en-gb/prep_conductor_subscribe_to_flow.htm).
6. (version 2021.4 and later) If your flows include parameters, enter any required or optional parameter values. You must enter required values for the flow to run.
    
    ![The New Task dialog is open, and Required Parameters are being selected.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_parameters_schedule_task.png)
7. Click **Create Task** to create the scheduled task.

## Schedule linked tasks

_Supported in Tableau Server and Tableau Cloud version 2021.3.0 and later._

**Note**: Starting in version 2022.1, Linked tasks functionality is enabled by default. Server and Site Administrators can turn off this functionality on the Settings page and on flow schedules in the Schedules dialog. In previous versions, Server Administrators must first enable this functionality to use and manage it. For more information, see [Step 2: Configure Flow Settings for your Tableau Server](https://help.tableau.com/current/server-linux/en-gb/prep_conductor_configure_server_site_settings.htm) and [Step 3: Create Schedules for Flow Tasks](https://help.tableau.com/current/server-linux/en-gb/prep_conductor_create_schedule_definitions.htm).

Use the Linked Tasks option to schedule up to 50 flows to run sequentially, one after the other. Easily set up your flow list by selecting your schedule, then select downstream flows to run in the order you choose.

Flows run in the order specified in the list. Use the menu to move flows around in your list or add new upstream or downstream flows to the list at any time.

Select the outputs that you want to include in the flow run and configure the settings to tell Tableau what to do with remaining flows in the schedule when the previous flow run fails.

![The Linked Tasks tab for scheduling and automating Tableau Prep flow runs.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_linked_tasks2.png)

1. Do one of the following:
    - (version 2022.1 and later) From the Explore page, in List view in the Actions menu, select Schedule Flow > Linked Task. If you select multiple flows in the list, you can also use the top Actions menu.
        
        ![Schedule a flow for a single task on the Explore tab.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_schedule_tasks_explore.jpg)
    - From the Overview page for the flow, **Scheduled Tasks** tab, click **New Task** and select the Linked Task tab, or click on the drop-down and select Linked Task.
        
        ![Schedule a flow for a single task on the Scheduled Tasks tab.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_schedule_tasks_overview.jpg)
        
        If the output step isn't assigned to a task, you can also create a new task from the Overview page. On that page, in the Schedules field, click Create new task.
2. In the **New Task** dialog, on the Linked Tasks tab, select a schedule from the drop-down list. Only schedules that are enabled for linked tasks are shown.
    
    ![A list of possible schedules for tasks.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_linked_tasks_schedule.png)
3. Click the Select output steps drop-down to select the flow outputs to run. By default, all flow outputs are included. To select specific outputs, clear the Include all current and future output steps for this flow tick box.
    
    The flow where the task is initiated is automatically set as the first flow to run, but you can use the menu to change the run order after you add other flows to your list.
    
    ![The Linked Tasks tab showing how you can reorder your flow runs and set your refresh type.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_linked_tasks3.png)
4. Select your refresh type from the following options:
    
    **Note**: If one input is configured to use incremental refresh and it is associated with multiple outputs, those outputs must be run together and must use the same refresh type. Otherwise, the flow will fail.
    
    - Full refresh (default): Refresh all data and create or append data to your table based on the flow output setting.
    - Incremental refresh: Refresh only the new rows and create or append data to your table based on the flow output setting. The incremental refresh option is only available when the flow is configured to use this refresh type. For more information, see [Refresh Flow Data Using Incremental Refresh](https://help.tableau.com/current/prep/en-gb/prep_incremental_refresh.htm).
        
        **Note**: Tableau Prep Conductor runs a full refresh for all outputs regardless of the run option you select if no existing output is found. Subsequent flow runs will use the incremental refresh process and retrieve and process only your new rows unless incremental refresh configuration data is missing or the existing output is removed.
5. (optional) If you are the flow owner, select Send email when done to notify users when the flow is successful. For more information about how to send email notifications on flow runs, see [Notify Users of Successful Flow Runs](https://help.tableau.com/current/server-linux/en-gb/prep_conductor_subscribe_to_flow.htm).
6. Add a data quality warning. You can turn flow run monitoring on or off at the flow level to generate a data quality warning that shows on the flow if the flow run fails. For more information about turning on data quality warnings see, [How to turn on a monitoring quality warning](https://help.tableau.com/current/online/en-gb/dm_dqw.htm?source=productlink#how-to-turn-on-a-monitoring-quality-warning).
    
    - From the More Actions ![More Actions menu icon.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_moreoptions_icon.png "prep") menu, next to the Flow name, select Data Labels > Flow Run Monitoring.
    - In the Flow Run Monitoring dialog, turn flow run monitoring on or off and optionally enter a warning message so that users of the data are aware of issues. The message remains until the flow runs successfully.
    
    ![Menu to set a flow data quality warning.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_linked_tasks_dqw_menu.png)
    
    ![Flow Run Monitoring dialog.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_linked_tasks_dqw_flow_run_monitoring_page.png)
7. Set remaining flow failure options:
    - Stop remaining tasks: Select this option to prevent the downstream tasks in the list from being queued to run.
    - Email me: Email notifications are automatically sent to the flow owner and the linked task creator when the flow fails, is suspended or is cancelled.
8. (version 2021.4 and later) If your flows include parameters, enter any required or optional parameter values. You must enter required values for the flow to run.
    
    ![The "New Task" dialog box with the “Linked Task” tab selected. The “Required Parameter” option is open.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_parameters_linked_tasks.png)
9. Click on the drop-down for the 2nd task to add your next flow. Flows that use the previous flow's outputs are shown automatically, or click View all flows to see all available flows.
    
    Select one or more flows and click Add or click Add Next Task to add more flow run tasks to your list.
    
    ![The Linked Tasks tab showing how you can add more flows to the linked tasks.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_linked_tasks4.png)
    
    If you don't have permission to run the flow, you must contact the flow owner to grant permissions before adding the flow to your list.
    
    ![A linked task creation window with an error message stating that permission is needed from the flow owner to run the selected flow.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_linked_tasks_no_permission.png)
10. Repeat steps 3–5 to configure your flow run options.
    
    **Note**: In version 2021.4 and earlier, click on the Edit icon ![Pencil icon representing the Edit function.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_linked_tasks_edit_icon.png) next to your new flow to expand the Options pane.
11. (Optional) Click on the drop-down next to any numbered task to open the menu to change the order of your flow tasks or insert new tasks between existing tasks.
    
    ![A dropdown menu with choices to reorder your tasks.](/tableau/current/en-gb/server-linux/en-gb/Img/prep_linked_tasks_move_menu.png)
12. Click **Create Tasks** to create the scheduled linked tasks.

### Who can do this

- The Server administrator can do this on all sites on the server. The Site administrator can do this on sites they have access to if the site settings to allow users to publish and schedule tasks is enabled.
- For linked tasks, the Server administrator can do this on all sites where the server settings to allow users to schedule linked tasks is enabled. The Site administrator can do this on sites they have access to if the site settings to allow users to schedule linked tasks is enabled.
- Flow owners and project leaders with the Creator site role can create flow tasks for flows or projects that they own respectively.

Site administrators, flow owners and project leaders can create flow tasks for the flows and projects that they own respectively. Only the Creator site role and above can create or edit a flow task.

For more information, see [Set Users' Site Roles](https://help.tableau.com/current/online/en-gb/users_site_roles.htm) and [Content Ownership and Permissions](https://help.tableau.com/current/online/en-gb/permissions.htm)
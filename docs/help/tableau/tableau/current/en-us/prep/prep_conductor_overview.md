---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1552dd39f9e4401ab178f82bb3c0adcccc607fad0f03c225a241607da8d5847
title: Keep Flow Data Fresh
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/prep/prep_conductor_overview.md
canonical_url: https://help.tableau.com/current/prep/en-us/prep_conductor_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1489ae816825245e8bef854ab26976835caf94a2bf34124db74a0014984444b6
description: Overview of keeping flow data fresh by running flows on a schedule.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Keep Flow Data Fresh

**Note**: The content in this topic is focused on running flows on a schedule, which requires the Data Management with Tableau Prep Conductor enabled. Starting in version 2020.4.1, the Data Management isn't required to create and edit flows in Tableau Server and Tableau Cloud and to run your flows manually.

You’ve built your flow and cleaned your data, but now you want to share your data set with others and you want to keep that data fresh. You can manually run your flows in Tableau Prep Builder and on the web and publish an extract to Tableau Server, but now there’s a better way.

Meet Tableau Prep Conductor, part of Data Management, and available in Tableau Server starting in version 2019.1 and in Tableau Cloud. If you add this option to your [Tableau Server](https://help.tableau.com/current/server/en-us/prep_publishserver_overview.htm) or [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_conductor_online_intro.htm) installation, you can use Tableau Prep Conductor to run your flows on a schedule to keep your flow data fresh.

For information about how to configure Tableau Prep Conductor, see Tableau Prep Conductor content in the [Tableau Server](https://help.tableau.com/current/server/en-us/prep_publishserver_overview.htm) and [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_conductor_online_intro.htm) help.

And starting in version 2021.3, you can run up to 20 flows on a schedule, one after the other using the new Linked Tasks option. For more information about running flows using linked tasks, see **Schedule linked tasks** in the [Tableau Server](https://help.tableau.com/current/server/en-us/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks) or [Tableau Cloud](https://help.tableau.com/current/online/en-us/prep_conductor_schedule_flow_task.htm#schedule-linked-tasks) help.

![The Tableau Prep Conductor Overview page on the web.](/tableau/current/en-us/prep/en-us/Img/prep_conductor_overview.png)

**Note**:If Tableau Catalog is installed, you can also see data quality warnings about your flow input data and view the upstream and downstream impact of fields in your flow on the new Lineage tab. For more information about Tableau Catalog, see [About Tableau Catalog](https://help.tableau.com/current/server/en-us/dm_catalog_overview.htm) in the Tableau Server help.

With Tableau Prep Conductor you can do the following:

- Configure your Server or Site to use Tableau Prep Conductor
    
    - Enable or disable Tableau Prep Conductor for individual sites
    - Set up email notifications for flow failures for flows that are run either on-demand or using a schedule
    - Configure flow timeout settings
- Publish a flow from Tableau Prep Builder to Tableau Server or Tableau Cloud. Starting in version 2020.4.1, the Data Management is not required to publish flows to the web.
    
    **Note**: Starting in Tableau Cloud version 2026.2.4, as a Creator, you can also upload flows directly to your site. For more information, see [Manage a Flow](https://help.tableau.com/current/online/en-us/prep_conductor_manage_flow.htm).
    
    - Upload data files or connect directly to your files (Tableau Prep Builder only) or databases. If connecting to databases, you can either embed the database credentials or require a user prompt.
        
        **Note**: If you connect to data files through a direct connection or publish your flow output to a file share, the files need to be in a location that Tableau Server can access. This option is not available for flows created on the web. For more information see [Step 4: Safe list Input and Output locations](https://help.tableau.com/current/server/en-us/prep_conductor_configure_network_shares.htm) in the Tableau Server help.
    - Select from a project hierarchy when publishing your flows
    - Enter tags and a description to help others find your flow
- Manage the flow
    
    - Set permissions
    - Move the flow to a different project
    - Change the flow owner
    - Add or edit tags
    - View the version history and select from the list to restore the flow to a previous version
    - Mark a flow as a favorite and add it to your favorites list
    - Edit an input connection and update credentials
    - View data sources created from a flow and link back to the flow that created it
- Create schedules to run your flows or run your schedules on demand
    
    - Add scheduled tasks to run the flow and select which flow outputs to update
    - Add scheduled linked tasks to run multiple flows one after the other
- Run the flow on demand without a schedule
- Monitor the flow
    
    - Set up email alert notifications
    - View errors
    - Monitor and restart flows that have been suspended
    - View run history
    - Use Admin views

## Other articles in this section
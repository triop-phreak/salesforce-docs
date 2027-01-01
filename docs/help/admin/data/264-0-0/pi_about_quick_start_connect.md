---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54e1b6ffeab6a1d0b817ff673f8b960e54fc7e170e0e580300c8b177f578f9a2
title: Connect and Prepare Data Quick Start Guide
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_about_quick_start_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11adb3f990e1da394b520bea12babd2a7911290d710fc1a44238c1a5972f4346
description: Get your event log data into Apromore so you can start analyzing your business processes.
products:
  - Data 360
release: "264"
---
# Connect and Prepare Data Quick Start Guide

Get your event log data into Apromore so you can start analyzing your business processes.

There are two primary ways of connecting your data to Apromore: uploading event logs or connecting data pipelines. Your data requires a case ID, an activity name, and a timestamp.

- **Case ID** is a unique identifier that groups related events into a single process instance.
- **Activity name** represents a single step or action in the business process.
- **Timestamps** allow Apromore to determine start and end times for the process instance, as well as for the individual steps and actions within the process.

1. Upload an event log for one-time or ad hoc analysis.
    1. In the Apromore Portal, click **Add new** and select **File upload**.
    2. Click **Browse** and select your comma-separated values (CSV) file, and click **Open**.
    3. Click **Select**.
    4. In the Configure schema page review the column mapping. Apromore automatically assigns column types—verify that your case ID, activity, unique name, and timestamp columns map correctly.
        
        The Configure schema page automatically detects column types. Confirm that `Case ID`, `Activity`, `Start timestamp`, `End timestamp`, and `Unique name` columns are correctly mapped. For any remaining columns, you can also set the attribute type manually:
        
        - Set a column as a **case attribute** if its value stays the same throughout a case—for example, region or product type.
        - Set a column as an **event attribute** if its value can change from event to event—for example, the system used or the current stage.
    5. If your log has a column representing a meaningful grouping—such as Stage or Department—set it as a perspective attribute.
        
        In the column type dropdown list, select **Event attribute (Perspective)**. This option makes the column available as a process perspective in **Process discoverer**, so you can view the process map grouped by that dimension instead of by activity.
    6. Click **Next**.
    7. Enter a name for the log and optionally add a description.
    8. Click **Upload**.
        
        The log uploads in the background. A spinning indicator appears in the **Home folder** page while the upload is in progress. When it stops, your log is ready to use.
2. Connect a data pipeline if your data updates regularly or comes from multiple sources.
    
    1. In the Apromore Portal, click **Pipelines** in the navigation panel.
    2. Click **Add pipeline** and select **From scratch**.
    3. Select your data source—local file system, your Apromore workspace, or a Data 360 connector.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
    
    Note If your source data includes only end timestamps, use the **Start times estimation** option in the transform step to calculate start times. This unlocks processing time and waiting time metrics in your analysis.
3. Prepare your data by merging and transforming it into the event log format.
    1. If your data comes from multiple sources, in your data pipeline click the **+** icon, and select **Merge**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
        
        Note If your data comes from a single source, skip this substep.
    2. Select the merge type.
        
        - **Join**—your datasets share a common key and you want to combine matching records side by side—for example, joining a cases table to a resources table on case ID.
        - **Append**—you have related event sequences from separate sources that belong to the same process—for example, combining events from two different systems into a single log.
    3. Select the datasets to merge and specify the join key if you're performing a join, then click **Apply**.
    4. In your data pipeline, click the **+** icon, and select **Transform**.
    5. Map your source columns to the required fields.
        
        - **Case ID**—a unique identifier for each process instance, such as an order number or ticket ID.
        - **Activity**—the name of the step or event that occurred, such as "Approve Payment" or "Close Ticket."
        - **Timestamp**—the date and time the event occurred.
        - **Unique name**—make sure all column names are unique.
    6. To rename a column, click the column name and enter the new name.
    7. To derive a new column from existing data—for example, combining a date column and a time column into a single timestamp—click **Add new** and define the expression.
    8. To hide or remove columns that you don't need, click the **X** icon for the column.
    9. Optionally, turn on **Start Time** if your source data only records when an activity ended.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)
        
        Note Start Time uses an algorithm to infer start times based on activity patterns in your log. Review the estimated values in **Process discoverer** after loading to confirm they're reasonable for your process.
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_tip.png)
        
        Tip Other columns that you keep—such as resource, role, cost, or case attributes—appear as filters and overlays in your process analysis. Keep the ones that are relevant to your business questions.
    10. Select the timestamp column that represents the end time of each activity.
    11. Optionally, click **Anonymize** to mask or remove columns that contain personally identifiable information.
    12. Select the columns that contain sensitive values, select **Anonymize** or **Ignore column**.
    13. Click **Apply**.

After you connect and prepare your data, you're ready to visualize your process.

#### See Also

- [Visualize Data Quick Start Guide](https://help.salesforce.com/s/articleView?id=data.pi_about_quick_start_visualize.htm&release=264.0.0&type=5 "Explore your business process as a visual map to understand how work flows through your organization.")
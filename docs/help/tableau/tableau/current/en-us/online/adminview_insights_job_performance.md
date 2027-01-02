---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 504377199cc0b03dac768e6aa261a55cab65e2fcd0b2f2bee792900c35b97c63
title: Job Performance Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/adminview_insights_job_performance.md
canonical_url: https://help.tableau.com/current/online/en-us/adminview_insights_job_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e8e9a48aabb0c24fcfadd22e47b86e9a7e87651241ed0c0f7f8f57abc73fbbe
description: Build custom views from the Job Performance data source covering extract refreshes and flow runs.
---
[Skip to main content](#main-content)

# Job Performance Data Source

Job Performance contains events and runtime information for background jobs on the site, such as extract refreshes and flow runs. Starting May 2023, Job Performance includes Tableau Bridge refresh data, including the Bridge client name, pooling data, and refresh started and completed times.

## Create custom views

If you're a site admin or someone who has been granted access to the Admin Insights project, you can access the Admin Insights data sources directly from Tableau Cloud using Web Authoring or through Tableau Desktop to build custom views. For more information about connecting to Admin Insights data sources, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Example: How many extract refreshes and flow runs occur on the site?

Use the following steps to create a view that displays the total number of extract refreshes and flow runs that occur on the site.

1. Connect to the Job Performance data source.
2. From the Data pane, drag Item Name, Item Type, Owner Email, and Job Type to the Rows shelf.
3. In the Rows shelf, right-click Item Name and select Sort.
4. In the Sort dialog, select Sort By > Field and Field Name > Job ID. Close the dialog.
5. From the Data pane, drag Started At (local) to the Columns shelf.
6. In the Columns shelf, right-click Started At (local) and select Exact Date. This converts the dimension to a measure.
7. From the Data pane, drag Job Result to Color and Job Execution Duration (Days) to Size on the Marks card.

### Example: What is the average job queued duration?

Use the following steps to create a view that displays the average job queued duration.

1. Connect to the Job Performance data source.
2. From the Data pane, drag Started At to the Columns shelf and Started At (local) to the Rows shelf.
3. In the Columns shelf, right-click the Started At field and select Day from the second set of values (i.e., May 11, 2022). This converts the field to a measure.
4. In the Rows shelf, right-click Started At (local) and select More > Hour from the first set of values (i.e., 9).
5. On the Marks card, select Square from the Shape dropdown menu.
6. From the Data pane, drag Job Queued Duration to Color on the Marks card. Right-click the field and select Measure > Average.
7. From the Data pane, drag Job ID to Size on the Marks card. Right-click the field and select Measure > Count (Distinct).

## Do more with your data

Using Tableau Prep, you can join Job Performance with other Admin Insights data sources on the following fields to get more visibility into your site. If you're analyzing data from multiple Tableau Cloud sites, you must also join on "Site LUID = Site LUID".

- Join Job Performance to Site Content on "Item ID = Item ID"

For more information, see [Aggregate, Join, or Union Data](https://help.tableau.com/current/prep/en-us/prep_combine.htm) in Tableau Prep Help.

## Data schema

The following table lists the fields included in the Job Performance data source. Each row of data corresponds to a unique background job and the related content item, providing information about job status, duration, and error details.

**Note:** The Job Performance data source does not include virtual connection information.

<table class="simple-table" style="max-width: 100%;">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 25%;">
                    <col style="width: 15%;">
                    <col>
                    </colgroup><tbody>
                        <tr>
                            <th>Folder</th>
                            <th>Field Name</th>
                            <th>Type</th>
                            <th>Description</th>
                        </tr>
                        <tr>
                            <td rowspan="9">Bridge</td>
                            <td>Agent is Pooled?</td>
                            <td>String</td>
                            <td>Indicates whether the Bridge client is part of a pool</td>
                        </tr>
                        <tr>
                            <td>Agent Name</td>
                            <td>String</td>
                            <td>Name of the Bridge client that performed the refresh</td>
                        </tr>
                        <tr>
                            <td>Agent Timezone</td>
                            <td>String</td>
                            <td>The timezone of the Bridge client</td>
                        </tr>
                        <tr>
                            <td>Agent Version</td>
                            <td>String</td>
                            <td>The version of Bridge deployed on the machine</td>
                        </tr>
                        <tr>
                            <td>Bridge Error Message</td>
                            <td>String</td>
                            <td>The error message associated with the failed request</td>
                        </tr>
                        <tr>
                            <td>Bridge Error Type</td>
                            <td>String</td>
                            <td>The type of refresh error</td>
                        </tr>
                        <tr>
                            <td>Bridge Initiator User Name</td>
                            <td>String</td>
                            <td>The user who initiated the refresh request, either from a scheduled task or manual run</td>
                        </tr>
                        <tr>
                            <td>Bridge Job Result</td>
                            <td>String</td>
                            <td>The result of the Bridge refresh job. Either Succeeded or Failed.</td>
                        </tr>
                        <tr>
                            <td>Pool Name</td>
                            <td>String</td>
                            <td>Name of the pool associated with the Bridge client</td>
                        </tr>
                        <tr>
                            <td rowspan="14">Dates</td>
                            <td>Bridge Completed At</td>
                            <td>Date-time</td>
                            <td>Date and time the Bridge refresh was completed in UTC</td>
                        </tr>
                        <tr>
                            <td>Bridge Completed At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the Bridge refresh was completed, adjusted by the Timezone parameter. Doesn't account for daylight savings.</td>
                        </tr>
                        <tr>
                            <td>Bridge Started At</td>
                            <td>Date-time</td>
                            <td>Date and time the Bridge refresh was started in UTC</td>
                        </tr>
                        <tr>
                            <td>Bridge Started At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the Bridge refresh was started, adjusted by the Timezone parameter. Doesn't account for daylight savings.</td>
                        </tr>
                        <tr>
                            <td>Completed At</td>
                            <td>Date-time</td>
                            <td>Date and time the job was completed in UTC</td>
                        </tr>
                        <tr>
                            <td>Completed At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the job was completed, adjusted by the Timezone parameter. Doesn't account for daylight savings.</td>
                        </tr>
                        <tr>
                            <td>Created At</td>
                            <td>Date-time</td>
                            <td>Date and time the job was created in UTC</td>
                        </tr>
                        <tr>
                            <td>Created At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the job was created, adjusted by the Timezone parameter. Doesn't account for daylight savings.</td>
                        </tr>
                        <tr>
                            <td>Overflow Queued At</td>
                            <td>Date-time</td>
                            <td>Date and time the job entered the overflow queue in UTC. This applies only to jobs that count toward concurrent jobs capacity. It's NULL for other jobs.</td>
                        </tr>
                        <tr>
                            <td>Overflow Queued At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the job entered the overflow queue, adjusted by the Timezone parameter. Doesn't account for daylight savings.</td>
                        </tr>
                        <tr>
                            <td>Queued At</td>
                            <td>Date-time</td>
                            <td>Date and time the job entered the queue in UTC. This applies only to jobs that don't count toward concurrent jobs capacity. It's NULL for other jobs.</td>
                        </tr>
                        <tr>
                            <td>Queued At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the job entered the queue, adjusted by the Timezone parameter. Doesn't account for daylight savings.</td>
                        </tr>
                        <tr>
                            <td>Started At</td>
                            <td>Date-time</td>
                            <td>Date and time the job was started in UTC</td>
                        </tr>
                        <tr>
                            <td>Started At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the job was started, adjusted by the Timezone parameter. Doesn't account for daylight savings.</td>
                        </tr>
                        <tr>
                            <td>Hyperlinks</td>
                            <td>Item Hyperlink</td>
                            <td>String</td>
                            <td>Full URL of the item on the site</td>
                        </tr>
                        <tr>
                            <td rowspan="7">Item</td>
                            <td>Item ID</td>
                            <td>String</td>
                            <td>The ID of the item related to the job. The ID is unique within each Item Type and Site.</td>
                        </tr>
                        <tr>
                            <td>Item LUID</td>
                            <td>String</td>
                            <td>The LUID of the item. The LUID is unique within each item type and site. Primarily used to reference content via the REST API.</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>String</td>
                            <td>For data sources, flows, and workbooks, the display name of the item that the job is related to.</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>String</td>
                            <td>The type of item that the job is related to. Either a data source, flow, workbook, or view.</td>
                        </tr>
                        <tr>
                            <td>Owner Email</td>
                            <td>String</td>
                            <td>Email address of the item owner</td>
                        </tr>
                        <tr>
                            <td>Parent Project Name</td>
                            <td>String</td>
                            <td>The Item Name of this item's Parent Project.</td>
                        </tr>
                        <tr>
                            <td>Parent Project Owner Email</td>
                            <td>String</td>
                            <td>The email address of the owner of the parent project (if any) that the item exists within.</td>
                        </tr>
                        <tr>
                            <td rowspan="11">Job</td>
                            <td>Error Message</td>
                            <td>String</td>
                            <td>Runtime details associated with the job, such as ID, status, and error messages</td>
                        </tr>
                        <tr>
                            <td>Final Job Result</td>
                            <td>String</td>
                            <td>The final result of the background job, either Succeeded or Failed</td>
                        </tr>
                        <tr>
                            <td>Job ID</td>
                            <td>String</td>
                            <td>The ID of the job generated. The ID is unique per Job Type and Site.</td>
                        </tr>
                        <tr>
                            <td>Job LUID</td>
                            <td>String</td>
                            <td>The LUID of the job. The LUID is unique with each job type and site. Primarily used to reference content via the REST API.</td>
                        </tr>
                        <tr>
                            <td>Job Result</td>
                            <td>String</td>
                            <td>The result of the background job, either Succeeded or Failed.</td>
                        </tr>
                        <tr>
                            <td>Job Type</td>
                            <td>String</td>
                            <td>The type of job. Either an extract refresh, incremental refresh, flow run, subscription, data alert, or metric.</td>
                        </tr>
                        <tr>
                            <td>Subscriber Email</td>
                            <td>String</td>
                            <td>Email address of the individual receiving the subscription</td>
                        </tr>
                        <tr>
                            <td>Subscriber ID</td>
                            <td>String</td>
                            <td>User ID of the subscription creator</td>
                        </tr>
                        <tr>
                            <td>Subscription Subject</td>
                            <td>String</td>
                            <td>The email Subject entered by the user when they subscribed to the workbook or view.</td>
                        </tr>
                        <tr>
                            <td>Was Manual Run</td>
                            <td>Boolean</td>
                            <td>Whether the job was initiated manually by selecting the "Run Now" option on the site.</td>
                        </tr>
                        <tr>
                            <td>Was Overflow Queued</td>
                            <td>Boolean</td>
                            <td>Whether the job counts toward concurrent jobs capacity. For more information, see <a href="https://help.tableau.com/current/online/en-us/to_site_capacity.htm" class="xref"> Tableau Cloud Capacity</a>.</td>
                        </tr>
                        <tr>
                            <td rowspan="2">Schedule</td>
                            <td>Schedule LUID</td>
                            <td>String</td>
                            <td>The LUID of the schedule that the background task is associated with</td>
                        </tr>
                        <tr>
                            <td>Schedule Name</td>
                            <td>String</td>
                            <td>Name of the schedule that the background task is associated with</td>
                        </tr>
                        <tr>
                            <td rowspan="8">-</td>
                            <td>Admin Insights Published At</td>
                            <td>Date-time</td>
                            <td>Date and time the Admin Insights data source was last published in UTC</td>
                        </tr>
                        <tr>
                            <td>Bridge Extract Upload Duration</td>
                            <td>Number</td>
                            <td>The amount of time it took for the extract to upload in seconds</td>
                        </tr>
                        <tr>
                            <td>Bridge Refresh Duration</td>
                            <td>Number</td>
                            <td>The amount of time elapsed since the refresh was started in seconds</td>
                        </tr>
                        <tr>
                            <td>Job Duration</td>
                            <td>Number</td>
                            <td>How long the job took to run, in seconds, including any time spent waiting in a queue.</td>
                        </tr>
                        <tr>
                            <td>Job Execution Duration</td>
                            <td>Number</td>
                            <td>The amount of time running after the job was started, in seconds.</td>
                        </tr>
                        <tr>
                            <td>Job Overflow Queued Duration</td>
                            <td>Number</td>
                            <td>The amount of time waiting in the overflow queue in seconds. This applies only to jobs that count toward concurrent jobs capacity. It's NULL for other jobs.</td>
                        </tr>
                        <tr>
                            <td>Job Queued Duration</td>
                            <td>Number</td>
                            <td>The amount of time waiting in the queue in seconds. This applies only to jobs that don't count toward concurrent jobs capacity. It's NULL for other jobs.</td>
                        </tr>
                        <tr>
                            <td>Timezone</td>
                            <td>Number</td>
                            <td>Specifies the timezone for displaying dates. This field represents an integer value used to determine the number of hours to offset from UTC. It doesn't account for Daylight Saving Time adjustments.</td>
                        </tr>
                    </tbody>
                </table>
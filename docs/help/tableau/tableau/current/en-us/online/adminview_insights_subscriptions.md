---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f5b485e9e4113491982b12062d985fbae1f79480add78a5e6bb88997a92fd06e
title: Subscriptions Data Source
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/en-us/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5252e21afb65cc674462351c2858e834ee2a0287871f57c019da204b0afab57a
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[Skip to main content](#main-content)

# Subscriptions Data Source

The Subscriptions data source provides details about subscriptions on the site, including the name of the creator and recipient, content item, job status, and schedules. Site administrators can use this data to improve the viewing experience for users who access content through subscriptions.

Starting in February 2024, the Subscriptions data source includes Tableau Pulse information for your site. The "Subscriber Group Name" and "Subscriber Group LUID" fields have been included in the User folder. These fields display the group name and LUID when a user is following a metric as part of a group.

## Create custom views

If you're a site admin or someone who has been granted access to the Admin Insights project, you can access the Admin Insights data sources directly from Tableau Cloud using Web Authoring or through Tableau Desktop to build custom views. For more information about connecting to Admin Insights data sources, see [Use Admin Insights to Create Custom Views](https://help.tableau.com/current/online/en-us/adminview_insights.htm).

### Example: How often do users receive subscriptions?

Use the following steps to create a view that displays how often users receive subscriptions.

1. Connect to the Subscriptions and TS Events data sources.
2. Select Data > Edit Blend Relationships.
3. In the Blend Relationships dialog, set the primary data source to Subscriptions, and select the Custom radio button.
4. Click Add.
5. In the Add/Edit Field Mapping dialog, map Subscriber Email to Actor User Name, and click OK.
6. Click OK to exit the Blend Relationships dialog.
7. From the Data pane, drag Subscriber Email, Subject, and Last Sent (local) to the Rows shelf.
8. From the Data pane, drag Number of Events to the Columns shelf.
9. Verify that Item LUID, Item Type, and Actor User Name are the linking fields in the Data pane. If there are broken links, click the icon next to the field name to link the two data sources.
10. From the Data pane, drag Subscription Status to Color on the Marks card.

### Example: What are the most popular Pulse metrics?

Use the following steps to create a view that displays the most popular Tableau Pulse metrics.

1. Connect to the Subscriptions data source.
2. From the Data pane, drag Item Type to the Filter shelf, and then select the Metric checkbox in the dialog.
3. Drag Item LUID and Item Name to the Rows shelf.
4. Drag CNT(Subscriber User LUID) to the Columns shelf.
5. From the toolbar, select the Sort Descending button to sort the X axis.
    
    **Note:** The viz displays subscribed users individually. To view users subscribed by group, use the "Subscriber Group Name" and "Subscriber Group LUID" fields.
6. From the menu, click Analysis > Create Calculated Field.
    
    1. Name:
        
        Is Group Follow
    2. Calculation:
        
        NOT ISNULL(Subscriber Group LUID)
7. From the Data pane, drag Is Group Follow to Color on the Marks card.
8. Drag Subscriber Group Name to Detail on the Marks card.
    
    > [!TIP]
    > 
    > Understanding which users chose to follow a metric themselves, rather than being added by others, can help identify which metrics are naturally popular.
9. From the menu, click Analysis > Create Calculated Field.
    
    1. Name:
        
        User Self-Followed
    2. Calculation:
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. From the Data pane, drag User Self-Followed to Color on the Marks card.

## Do more with your data

Using Tableau Prep, you can join Subscriptions with other Admin Insights data sources on the following fields to get more visibility into your site. If you're analyzing data from multiple Tableau Cloud sites, you must also join on "Site LUID = Site LUID".

- Join Subscriptions to TS Events on "Subscriber Email = Actor User Name"

For more information, see [Aggregate, Join, or Union Data](https://help.tableau.com/current/prep/en-us/prep_combine.htm) in Tableau Prep Help.

## Data schema

The following table lists the fields included in the Subscriptions data source. Each row of data corresponds to a subscription and recipient combination.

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
                            <td rowspan="5">Content</td>
                            <td>Item LUID</td>
                            <td>String</td>
                            <td>The LUID of the item included in the subscription</td>
                        </tr>
                        <tr>
                            <td>Item Type</td>
                            <td>String</td>
                            <td>The type of item included in the subscription, either a workbook or view.</td>
                        </tr>
                        <tr>
                            <td>Item Name</td>
                            <td>String</td>
                            <td>Display name of the item included in the subscription</td>
                        </tr>
                        <tr>
                            <td>Item Owner Email</td>
                            <td>String</td>
                            <td>Email address of the item owner</td>
                        </tr>
                        <tr>
                            <td>Item Hyperlink</td>
                            <td>String</td>
                            <td>Full URL of the item on the site</td>
                        </tr>
                        <tr>
                            <td rowspan="14">Subscription</td>
                            <td>Data Conditions</td>
                            <td>String</td>
                            <td>The condition for when subscriptions are sent, either Always or When data is available</td>
                        </tr>
                        <tr>
                            <td>Has Image Attached</td>
                            <td>Boolean</td>
                            <td>Indicates whether an image is attached to the subscription email</td>
                        </tr>
                        <tr>
                            <td>Has PDF Attached</td>
                            <td>Boolean</td>
                            <td>Indicates whether a PDF is attached to the subscription email</td>
                        </tr>
                        <tr>
                            <td>Is Extract Refresh Triggered</td>
                            <td>Boolean</td>
                            <td>Indicates whether the data extract associated with the subscription has been refreshed</td>
                        </tr>
                        <tr>
                            <td>Schedule LUID</td>
                            <td>String</td>
                            <td>The LUID of the schedule</td>
                        </tr>
                        <tr>
                            <td>Schedule Name</td>
                            <td>String</td>
                            <td>Name of the schedule</td>
                        </tr>
                        <tr>
                            <td>Subject</td>
                            <td>String</td>
                            <td>The subject of the subscription</td>
                        </tr>
                        <tr>
                            <td>Subscription LUID</td>
                            <td>String</td>
                            <td>The LUID of the subscription</td>
                        </tr>
                        <tr>
                            <td>Subscription Status</td>
                            <td>String</td>
                            <td>Status of the subscription, either Active or Suspended.</td>
                        </tr>
                        <tr>
                            <td>Subscription ID</td>
                            <td>Number</td>
                            <td>The ID of the subscription</td>
                        </tr>
                        <tr>
                            <td>Created At</td>
                            <td>Date-time</td>
                            <td>Date and time the subscription was created in UTC</td>
                        </tr>
                        <tr>
                            <td>Created At (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the subscription was created, adjusted by the Timezone parameter.</td>
                        </tr>
                        <tr>
                            <td>Last Sent</td>
                            <td>Date-time</td>
                            <td>Date and time the subscription was last sent in UTC</td>
                        </tr>
                        <tr>
                            <td>Last Sent (Local)</td>
                            <td>Date-time</td>
                            <td>Date and time the subscription was last sent, adjusted by the Timezone parameter.</td>
                        </tr>
                        <tr>
                            <td rowspan="6">User</td>
                            <td>Created By User Email</td>
                            <td>String</td>
                            <td>Email address of the user that created the subscription</td>
                        </tr>
                        <tr>
                            <td>Created By User LUID</td>
                            <td>String</td>
                            <td>The LUID of the user that created the subscription</td>
                        </tr>
                        <tr>
                            <td>Subscriber Email</td>
                            <td>String</td>
                            <td>Email address of the user receiving the subscription</td>
                        </tr>
                        <tr>
                            <td>Subscriber User LUID</td>
                            <td>String</td>
                            <td>The LUID of the user receiving the subscription</td>
                        </tr>
                        <tr>
                            <td>Subscriber Group Name</td>
                            <td>String</td>
                            <td>If user is following a metric as part of a group, the name of the group.</td>
                        </tr>
                        <tr>
                            <td>Subscriber Group LUID</td>
                            <td>String</td>
                            <td>If user is following a metric as part of a group, the LUID of the group.</td>
                        </tr>
                        <tr>
                            <td rowspan="6">Schedule</td>
                            <td>Day of Month</td>
                            <td>String</td>
                            <td>Day of the month on which this schedule will run</td>
                        </tr>
                        <tr>
                            <td>Day of Week</td>
                            <td>String</td>
                            <td>Day of the week on which this schedule will run</td>
                        </tr>
                        <tr>
                            <td>Schedule Type</td>
                            <td>String</td>
                            <td>Indicates whether the schedule runs on an hourly, daily, weekly, or monthly basis.</td>
                        </tr>
                        <tr>
                            <td>Minute Interval</td>
                            <td>String</td>
                            <td>How frequently the schedule runs, in minutes.</td>
                        </tr>
                        <tr>
                            <td>Start At Minute</td>
                            <td>String</td>
                            <td>Time of day when the schedule will start</td>
                        </tr>
                        <tr>
                            <td>End At Minute</td>
                            <td>String</td>
                            <td>Time of day when the schedule will end</td>
                        </tr>
                        <tr>
                            <td rowspan="6">Task</td>
                            <td>Task LUID</td>
                            <td>String</td>
                            <td>The LUID of the task</td>
                        </tr>
                        <tr>
                            <td>Task ID</td>
                            <td>Number</td>
                            <td>The ID of the task</td>
                        </tr>
                        <tr>
                            <td>Task Type</td>
                            <td>String</td>
                            <td>The type of background job associated with this task, such as extract, subscription, or Bridge refresh.</td>
                        </tr>
                        <tr>
                            <td>Consecutive Failure Count</td>
                            <td>Number</td>
                            <td>Number of times the task has failed</td>
                        </tr>
                        <tr>
                            <td>Historical Queue Time</td>
                            <td>Number</td>
                            <td>Amount of time the task has spent in the queue, in seconds.</td>
                        </tr>
                        <tr>
                            <td>Historical Run Time</td>
                            <td>Number</td>
                            <td>Amount of time taken for the task to complete, in seconds. Doesn't include queue time.</td>
                        </tr>
                        <tr>
                            <td rowspan="4">-</td>
                            <td>Admin Insights Published At</td>
                            <td>Date-time</td>
                            <td>Date and time the Admin Insights data source was last published in UTC</td>
                        </tr>
                        <tr>
                            <td>Number of Recipients</td>
                            <td>Number</td>
                            <td>Distinct count of recipients</td>
                        </tr>
                        <tr>
                            <td>Number of Subscriptions</td>
                            <td>Number</td>
                            <td>Distinct count of subscriptions</td>
                        </tr>
                        <tr>
                            <td>Timezone</td>
                            <td>String</td>
                            <td>Specifies the timezone for displaying dates. This field represents an integer value used to determine the number of hours to offset from UTC. It doesn't account for Daylight Saving Time adjustments.</td>
                        </tr>
                    </tbody>
                </table>
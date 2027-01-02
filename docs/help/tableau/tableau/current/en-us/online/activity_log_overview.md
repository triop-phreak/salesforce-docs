---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 148c51ef1751de0a4936f03aac60fae75b035b54f5b8fd373f37dceb05c5a992
title: Activity Log
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/activity_log_overview.md
canonical_url: https://help.tableau.com/current/online/en-us/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c83e32a2b9f2e56b043e8ec92a74e07faf0abd873dd233eb33fc3ea016bbd3a
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Activity Log

> [!TIP]
> 
> **Important:** Between March 16 and March 31, 2026, the Activity Log feature in Tableau Cloud migrated to Hyperforce. For details on required policy updates and new folder structures, see [About the Hyperforce migration](https://help.tableau.com/current/online/en-us/activity_log_setup.htm#hyperforce-migration).

Tableau Cloud records event logs for tenant and site activity as JSON text files. Your license edition determines how you can access the logs, how often they update, and how long data is retained. For more information, see [Event update frequency and data retention](#update-frequency-and-data-retention).

Use these logs to:

- **View and analyze event data:** Access detailed event data for Tableau Cloud, capturing compliance information and tracking activities on your tenants and sites. All events include a timestamp and the ID of the actor, and if relevant, the ID of the affected content.
- **Audit permissions changes:** Track and audit permissions changes, such as adding or removing users from a group, moving content between projects, and explicitly changing content permissions. This is essential for implementing robust controls for compliance purposes.
- **Supplement Admin Insights:** Enhance the information provided by Admin Insights and Admin Views to track site activity and usage metrics. You can integrate Activity Log data with monitoring tools, such as Splunk or Amazon EventBridge to query log fields and answer questions like the last 10 actions taken by a user, who last performed an event on content, and what the last action on content was. Activity Log data can also be imported to cloud data warehouses for analysis, such as Snowflake, Data Bridge, Google BigQuery.

If you have a Tableau Enterprise or Tableau+ license, you can also access entity snapshots through the Tableau Cloud Manager REST API. These are a separate data type that captures the full state of your site's content, users, and relationships at a point in time. Entity snapshots aren't available through the Activity Log S3 integration. For more information, see [Use Entity Snapshots](https://help.tableau.com/current/online/en-us/activity_log_entity_snapshots.htm).

## Accessing Activity Log events

Before you jump into Activity Log, it's important to understand the different event types in Tableau Cloud and how to access them.

### Tenant events

Tenant events record changes that occur within Tableau Cloud Manager (TCM). These events include activities like assigning user site roles, changing site role capacity limits, and monitoring license consumption across sites. Users with a Cloud Administrator role can get tenant events using the platform data methods in the TCM REST API. For more information, see [Platform Data](https://help.tableau.com/current/api/cloud-manager/en-us/docs/platform_data.html) in TCM REST API Reference.

For a full list of tenant events, see [Activity Log Tenant Event Type Reference](https://help.tableau.com/current/online/en-us/activity_log_tenant_schema.htm).

### Site events

Site events record changes that occur within Tableau sites. These events include activities like login successes and failures, permission changes, and user interactions with content.

You can get site events in two ways:

- **TCM REST API:** Use the platform data methods. You must be a Cloud Administrator to use this API. For more information, see [Platform Data](https://help.tableau.com/current/api/cloud-manager/en-us/docs/platform_data.html) in TCM REST API Reference.
- **Amazon S3:** Configure the Activity Log to send log data to an Amazon Simple Storage Service (S3) bucket for analysis. For more information, see [Set Up Activity Log](https://help.tableau.com/current/online/en-us/activity_log_setup.htm).

For a full list of site events, see [Activity Log Site Event Type Reference](https://help.tableau.com/current/online/en-us/activity_log_schema.htm).

## Event update frequency and data retention

Depending on your license edition, there are different values for log update frequency and data retention.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                        <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        <col class="TableStyle-Basic-Border-Column-Column1">
                        </colgroup><thead>
                            <tr class="TableStyle-Basic-Border-Head-Header1">
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th>
                                <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tableau (default)</th>
                                <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Advanced Management, Tableau Enterprise, and Tableau+</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Access method</b>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Cloud Manager REST API</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                    <p>Tableau Cloud Manager REST API</p>
                                    <p>Customer-managed Amazon S3 bucket</p>
                                </td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                                <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td>
                                <td style="background-color: #d3d3d3;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Update frequency</b>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1 day*</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Less than 15 minutes</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #d3d3d3;">&nbsp;</td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Data retention</b>
                                </td>
                                <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 days</td>
                                <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                    <p>365 days</p>
                                    <ul>
                                        <li>
                                            <p>Data retention for TCM REST API platform data methods started on December 2, 2025. If you upgrade from a Tableau license edition to an Enterprise or Tableau+ license, you'll get access to up to 365 days of historical data.</p>
                                        </li>
                                        <li>
                                            <p>Data retention for Amazon S3 is determined based on the S3 Lifecycle configuration of your bucket. For more information, see <a href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/how-to-set-lifecycle-configuration-intro.html" target="_blank">Setting an S3 Lifecycle configuration on a bucket</a> in AWS Help.</p>
                                        </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                            </tr>
                            <tr class="TableStyle-Basic-Border-Body-Body1">
                            </tr>
                        </tbody>
                    </table>

**\*Note:** Logs are batched daily and typically arrive a few hours past midnight for the previous day's activity. The availability time is based on the local time zone of your site's pod. For example, a site hosted on prod-useast-a would see logs become available based on Eastern Time.

## Other articles in this section
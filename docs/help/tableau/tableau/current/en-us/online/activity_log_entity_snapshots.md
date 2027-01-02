---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dea92f3fca519566788cf4c5e0cb653ce19ad043bc3d40dc4dc4e7b53bb242bc
title: Use Entity Snapshots
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/en-us/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3447e6bceb7005228a9a39c8163f0c6a14b6d4ad9cc1a1a74c4590bcf7f8196a
description: Entity snapshots provide cloud administrators with a tabular record of the content, users, and relationships that make up your site
products:
  - Tableau Advanced Management
---
[Skip to main content](#main-content)

# Use Entity Snapshots

Entity snapshots provide cloud administrators with a tabular record of the content, users, and relationships that make up your site. While standard event logs record what occurred at a specific moment, entity snapshots capture the full state of everything that existed at that time. Entity snapshots are available only through the Tableau Cloud Manager (TCM) REST API, not through the Activity Log S3 integration.

With entity snapshots, you can monitor and optimize your deployment, automate content management, and ensure your site meets security and compliance requirements.

## Before you begin

- You must have a Tableau Enterprise or Tableau+ license.
- You must have the cloud administrator role in TCM.
- You must configure a personal access token (PAT) or unified access token (UAT) to authenticate your TCM REST API sessions.

## Entity snapshots versus event logs

Entity snapshots and event logs are both valuable administrative tools, but they serve different purposes. To determine which data type fits your use case, consider the following:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    </colgroup><thead>
                        <tr class="TableStyle-Basic-Border-Head-Header1">
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th>
                            <th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Entity snapshots</th>
                            <th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Event logs</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Purpose</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Captures the full state of site content, users, and relationships at a specific moment.</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Captures actions and activities across tenants and sites as they occur.</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Update frequency</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Every 60 minutes</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Tableau (default): 1 day</p>
                                <p>Advanced Management, Tableau Enterprise, and Tableau+: Less than 15 minutes</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Data retention</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14 days</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>Tableau (default): 14 days</p>
                                <p>Advanced Management, Tableau Enterprise, and Tableau+: Up to 365 days</p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Format</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tabular data sets delivered as parquet files</td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Semi-structured event records delivered as JSON text files</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Access</b>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tableau Cloud Manager REST API</td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau Cloud Manager REST API or Amazon S3</td>
                        </tr>
                    </tbody>
                </table>

## Retrieve entity snapshots

To retrieve entity snapshots, use the `List entity snapshots for site` and `Get entity snapshots for site` platform data methods in the Tableau Cloud Manager REST API. For more information, see [Platform Data](https://help.tableau.com/current/api/cloud-manager/en-us/docs/platform_data.html).

The retrieval process involves these steps:

1. Authenticate your session using a PAT or UAT.
2. Identify your site LUID (locally unique identifier).
3. Generate download URLs for your snapshot files.

## Understand the snapshot schema

Each snapshot download contains a set of tables, where each table represents a specific entity type on your site, such as workbooks, users, or projects. To understand the attributes available in each table, review the schema definitions before building integrations or dashboards. For a full list of entity snapshot tables, see [Entity Snapshots Reference](https://help.tableau.com/current/online/en-us/activity_log_entity_snapshots_reference.htm).

## Integrate snapshot data

After you download your snapshot files, complete these steps to store and integrate the data into your workflows. You can also automate this process using the [Tableau Cloud Platform Data Loader](https://github.com/tableau/tabcloud_platform_data_loader), an open source tool available on GitHub.

1. **Copy to centralized storage**: Upload your files to a cloud repository, such as Amazon S3, Azure, or Google Cloud Storage. You can also use local file storage if you prefer.
2. **Import to data warehouses**: Import the data into data warehouses such as Snowflake, Amazon Redshift, or Google BigQuery.
3. **Create monitoring dashboards**: Combine your historical snapshot data with Activity Log events in Tableau or other analytical tools to build compliance and site performance dashboards. These dashboards can also be shared with non-admins through row-level security.

Entity snapshots refresh every 60 minutes and are retained for 14 days. For update frequency and data retention for Activity Log events, see [Event update frequency and data retention](https://help.tableau.com/current/online/en-us/activity_log_overview.htm#update-frequency-and-data-retention).
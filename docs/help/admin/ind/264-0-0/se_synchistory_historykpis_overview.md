---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f371d05534ffb30900a0479ef58a8399b2b0a534385244bfa123caa8ac0435e7
title: Sync Performance Analysis with KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_synchistory_historykpis_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_synchistory_historykpis_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd7f1a0289102e9ab65d16dcc6d09aa25d83f3a7216a0635247322bc1002bb3b
description: Use the Sync History KPIs page to analyze sync performance and troubleshoot sync issues.
products:
  - Consumer Goods
release: "264"
---
# Sync Performance Analysis with KPIs

Use the Sync History KPIs page to analyze sync performance and troubleshoot sync issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Use the Sync History KPIs page to get detailed insights into sync performance and proactively manage system performance and user experience. This feature simplifies troubleshooting of sync issues and reduces dependency on Salesforce support.

Administrators can use the information on this page to:

- Monitor detailed sync information, including record counts, data volumes, API calls, and sync durations for individual sync artifacts.
- Detect performance bottlenecks by identifying the artifacts that consume the most time during sync execution. This insight helps you to make informed adjustments to the sync configuration and optimize performance.
- Compare current and historical sync data to verify downloaded data for various components like attachments, tracked objects, named fetch trees, and named queries.

## Turn on Sync History KPIs Page

Enable the Include KPIs in sync logs sync setting for the administrators to view the detailed sync performance metrics on the Sync History KPIs page. To access this page, use the View Sync KPIs option for a specific sync record on the Sync History page.

## About Sync History KPIs Page

The Sync History KPIs page features a Summary tab, followed by individual tabs for each component: Tracked Objects, Named Fetch Trees, and Named Queries. You can view the KPIs for each sync artefact by accessing its respective component tab.

The page header contains these information about a sync record:

 
| FIELD | DESCRIPTION |
| --- | --- |
| Duration | Specifies the total time taken to complete the sync process, from start to completion. This duration includes the time spent in the queue during initial sync and first sync of the day (FSOD). |
| Avg Duration | Specifies the average duration of the last five syncs of the same type by the same user. |
| Downloaded Records / Uploaded Records | Specifies the total number of records that were downloaded or uploaded in the sync instance. |
| Total API Calls | Specifies the total number of API calls made by the device during sync, such as entity downloads, attachments, and metadata retrievals. |
| Avg Count of Downloaded Records / Avg Count of Uploaded Records | Specifies the average number of records that were downloaded or uploaded in the most recent five syncs. |

## Summary Tab

The Summary tab provides an overview of the KPIs for these components - tracked objects, named fetch trees, named queries, and attachments. The component tables show the top 5 entries with the most records, and include both APEX and REST executions. The tables on the Summary tab are dynamic and appear only if the corresponding data was downloaded during that sync process.

The individual entity tables provide details such as the name of the object or query, time taken to complete a sync process, the number of records synced, average number of records synced for the last five syncs, and average time taken for the last five sync processes. The Attachment section shows the number of attachments downloaded during the sync, the time taken to download all of them, and the total size of the downloaded attachments.

## Tracked Object Tab

The Tracked Object tab data breaks down sync time and data volume by each specific tracked object, such as Accounts or Contacts. You can identify the exact objects that cause sync delays or high data usage and optimize the sync configuration for those objects. The table contains object names and data transfer details such as downloaded IDs and records.

During sync, IDs are downloaded to retrieve records. The sync app uses these IDs to identify new, changed, and deleted records across various sync operations. The system calculates the total number of downloaded records based on the new and changed records it detects during the sync processes. All these metrics are shown as both individual measurements and aggregated totals to provide a complete view of API interactions and data flow during sync.

## Named Fetch Trees Tab

Use the key metrics and information about named fetch tree (NFT) execution on this tab to identify data relationships that are are slow or download excessive data. You can identify and fix bottlenecks to accelerate sync times, reduce network traffic, and lower the processing load on both the server and the mobile app. The table tracks data points such as tree name and its object identification details, input IDs, aggregated execution statistics, and comprehensive download quantities for records and IDs.

## Named Queries Tab

Use the performance data on this tab to identify and address slow and inefficient queries or adjust the usage of system resources. The table shows key execution metrics, such as bindable name of the named query, the aggregated duration of API calls (in milliseconds), and the number of IDs downloaded. On the tab header, you can see the total count of API calls, overall duration of all API calls and total number of IDs that were downloaded.
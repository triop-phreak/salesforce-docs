---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 555f92cadc3ecb693c9028b6d2153c0b7d997212d767ce4e05911760b88cff0f
title: Data Pipelines Limits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8504079ff24b7213dbf30609857f63ff7c5a6594b73bc68fa18f708a4a52e645
description: Review the limits for Salesforce Data Pipelines. If needed, you can purchase more licenses to increase the base limits.
products:
  - Cross Cloud
release: "264"
---
# Data Pipelines Limits

Review the limits for Salesforce Data Pipelines. If needed, you can purchase more licenses to increase the base limits.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Salesforce Data Pipelines, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note If you purchased Data Pipelines and CRM Analytics, each has separate limits that are enforced independently. For example, datasets created by recipes created with CRM Analytics don’t affect the Data Pipelines limit on total rows for all datasets.

This table lists Data Pipelines’ org-level limits.

   
| Value | Limit | Can Add On? | Details |
| --- | --- | --- | --- |
| Total rows in all datasets\* | 250 million | Yes | Each dataset supports up to 2 billion rows. If your org has less than 2 billion allocated rows, each dataset supports up to your org’s allocated rows. |
| Rows processed | 100 million per month | Yes | The total number of rows output by all recipes to all datasets in a month. Anytime a recipe updates a dataset, the number of rows processed increases. For example, each time a recipe updates a dataset with 1 million rows, the number of rows processed increases. After 4 updates, the number of rows processed is 4 million. |
| Recipe job runtime | 30 hours per month | Yes | Excludes queue time and data sync. All jobs started after time is exceeded are blocked until the next calendar month (GMT). Approximate 100 million rows can be processed in 30 hours, but the actual rows/hour depends on transformations applied and data complexity. |
| Concurrent recipes | 1 | Yes. The maximum is 5. |   |
| Queries | 1 million per day | Yes |   |
| Assignable user licenses | 3 | Yes |   |
| Maximum file size for all CSV uploads in a rolling 24-hour period | 20 GB | No |   |
| Maximum number of recipes | 1000 | Yes | This limit is shared between CRM Analytics and Data Pipelines if you purchased both. Both licenses add to the pool. |
| Maximum amount of time each recipe can run | 48 hours | No |   |
| Maximum dependent jobs for an event-based schedule | 5 | No |   |

\*When you have both CRM Analytics and Data Pipelines licenses, the limit value stacks.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note The per month limit is the calendar month, and the accumulated value is reset at midnight of the first day of each month.

## Dataset Field Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6581e263">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6581e266">Limit</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e263 ">Maximum number of fields in a dataset</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e266 ">
              <span id="sdp_limits__InsightsLimitValue_MaxFieldsInDataset"><a name="sdp_limits__InsightsLimitValue_MaxFieldsInDataset"><!-- --></a>5,000</span> (including up to 1,000 date fields)
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e263 ">Maximum number of decimal places for each value in a numeric field in a dataset
              (overflow limit)</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e266 ">
              <p>
                <span id="sdp_limits__InsightsLimitValue_MaxDecimalPlaces"><a name="sdp_limits__InsightsLimitValue_MaxDecimalPlaces"><!-- --></a>17 decimal places</span>
              </p>
              <p>When a value exceeds the maximum number of decimal places, it overflows. Both
                100,000,000,000,000,000 and 10,000,000,000,000,000.0 overflow because they use
                more than 17 decimal places. A number also overflows if it’s greater (or less)
                than the maximum (or minimum) supported value. 36,028,797,018,963,968 overflows
                because its value is greater than 36,028,797,018,963,967. -36,028,797,018,963,968
                overflows because it’s less than -36,028,797,018,963,967.</p>
              <p>When a number overflows, the resulting behavior in Data Pipelines is
                unpredictable. Sometimes Data Pipelines throws an error. Sometimes it replaces a
                numeric value with a null value. And sometimes mathematical calculations, such as
                sums or averages, return incorrect results. Occasionally, Data Pipelines handles
                numbers up to 19 digits without overflowing because they are within the maximum
                value for a 64-bit signed integer (2<sup>63</sup> - 1). But numbers of these
                lengths aren’t guaranteed to process.</p>
              <p style="margin-bottom:0;">As a best practice, stick with numbers that are 17 decimal places or fewer. If
                numbers that overflow are necessary, setting lower precision and scale on the
                dataset containing the large numbers sometimes prevents overflow.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e263 ">Maximum value for each numeric field in a dataset, including decimal
              places</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e266 ">
              <p>
                <span id="sdp_limits__InsightsLimitValue_MaxNumericValue"><a name="sdp_limits__InsightsLimitValue_MaxNumericValue"><!-- --></a>36,028,797,018,963,967</span>
              </p>
              <p style="margin-bottom:0;">For
                example, if three decimal places are used, the maximum value is
                36,028,797,018,963.967</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e263 ">Minimum value for each numeric field in a dataset, including decimal
              places</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e266 ">
              <p>
                <span id="sdp_limits__InsightsLimitValue_MinNumericValue"><a name="sdp_limits__InsightsLimitValue_MinNumericValue"><!-- --></a>-36,028,797,018,963,968</span>
              </p>
              <p style="margin-bottom:0;">For
                example, if five decimal places are used, the minimum value is
                -36,028,797,018,9.63968</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e263 ">
              <span id="sdp_limits__fieldMaxCharsDesc"><a name="sdp_limits__fieldMaxCharsDesc"><!-- --></a>Maximum number of characters in a field</span>
            </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e266 ">
              <span id="sdp_limits__fieldmaxchars"><a name="sdp_limits__fieldmaxchars"><!-- --></a>32,000</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note If your org hasn’t enabled [Handle Null Numeric Values](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_null_measures.htm&type=5&language=en_US), the maximum number of decimal places for each value in a numeric field in a dataset is 16. All orgs created after Spring ’17 have Null Measure Handling enabled.

## Data Sync Limits

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6581e385">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6581e388">Limit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6581e391">Can Add On?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e385 ">Maximum number of concurrent data sync runs</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e388 "><span id="sdp_limits__maxConcurrentDataSyncJobs"><a name="sdp_limits__maxConcurrentDataSyncJobs"><!-- --></a>2</span></td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e391 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e385 ">Maximum number of objects that can be enabled for data sync, including local
              and remote objects</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e388 "><span id="sdp_limits__objectsmaxnum"><a name="sdp_limits__objectsmaxnum"><!-- --></a>50</span></td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e391 ">Yes. The maximum is 600. This limit is shared between CRM Analytics and Data
              Pipelines if you purchased both. Both licenses add to the pool. The 600 maximum
              applies to Data Pipelines only.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e385 ">Maximum amount of time each data sync job can run for local
              objects</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e388 ">48 hours</td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e391 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e385 ">Maximum amount of time each data sync job can run for remote
              objects</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e388 "><span id="sdp_limits__DataSyncMaxTime"><a name="sdp_limits__DataSyncMaxTime"><!-- --></a>12 hours</span></td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e391 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e385 ">
              <p>Data sync limits for each job:</p>
              <ul>
                <li>NetSuite Connector</li>

                <li>Zendesk Connector</li>

              </ul>
            </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e388 ">Up to 100,000 rows or 500 MB per object, whichever limit is reached first
            </td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e391 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e385 ">
              <p>Data sync limits for each job:</p>
              <ul>
                <li>Amazon Athena Connector</li>

                <li>Oracle Eloqua Connector</li>

              </ul>
            </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e388 ">Up to 10 million rows or 5 GB per object, whichever limit is reached first
            </td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e391 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e385 ">
              <p>Data sync limits for each* job:</p>
              <ul>
                <li>AWS RDS Aurora MySQL Connector</li>

                <li>AWS RDS Aurora PostgresSQL Connector</li>

                <li>AWS RDS MariaDB Connector</li>

                <li>AWS RDS MySQL Connector</li>

                <li>AWS RDS PostgreSQL Connector</li>

                <li>AWS RDS SQL Server Connector</li>

                <li>Google Analytics Core Reporting V4 Connector</li>

                <li>Google Cloud Spanner Connector</li>

                <li>Marketo Connector (Beta)</li>

                <li>Microsoft Azure Synapse Analytics Connector</li>

                <li>Microsoft Dynamics CRM Connector</li>

                <li>Salesforce Marketing Cloud Engagement OAuth 2.0 Connector</li>

                <li>SAP HANA Cloud Connector</li>

              </ul>
            </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e388 ">Up to 20 million rows or 10 GB per object, whichever limit is reached first
            </td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e391 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e385 ">
              <p>Data sync limits for each job*:</p>
              <ul>
                <li>Databricks Connector</li>

                <li>Salesforce External Connector</li>

              </ul>
            </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e388 ">Up to 100 million rows or 50 GB per object, whichever limit is reached
              first</td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e391 ">Yes. The maximum is 2000 million rows or 1000 GB per object.</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e385 ">
              <p>Data sync limits for each job*✝:</p>
              <ul>
                <li>Amazon Redshift Connector</li>

                <li>Amazon S3 Connector</li>

                <li>Google BigQuery for Legacy SQL Connector</li>

                <li>Google BigQuery Standard SQL Connector</li>

                <li>Heroku Postgres Connector</li>

                <li>Microsoft Azure SQL Database Connector</li>

                <li>Snowflake Input Connector</li>

              </ul>
            </td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e388 ">Up to 250 million rows or 100 GB per object, whichever limit is reached
              first</td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e391 ">No</td>

          </tr>
        </tbody>
      </table>

\*When using these connectors, Salesforce Government Cloud data is protected in transit with advanced encryption and can sync up to 10 million rows or 5 GB for each connected object, whichever limit is reached first.

✝When you have both CRM Analytics and Data Pipelines licenses, the higher limit of the two applies.

## Recipe Limits

 
| Value | Limit |
| --- | --- |
| Maximum number of Data Prep previews per hour per user | 4,000 |
| Time out for data load jobs (CSV uploads, recipes, and data sync) that have been scheduled but not executed | 5 minutes |

## Output Limits

When you have both CRM Analytics and Data Pipelines licenses, the data size limit value stacks per 24-hour period.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6581e684">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6581e687">Limit</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6581e690">Can Add On?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e684 ">CSV data written to Salesforce</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e687 ">1 GB per day</td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e690 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e684 ">Data written to Salesforce</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e687 ">10 GB per day</td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e690 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e684 ">Data written to Tableau Hyper (Tableau Online)</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e687 ">
              <p>10 GB per day</p>
              <p style="margin-bottom:0;">12-hour maximum amount of time each job can run.</p>
            </td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e690 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e684 ">Data written to Azure Data Lake</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e687 ">
              <p>10 GB per day</p>
              <p style="margin-bottom:0;">12-hour maximum amount of time each job can run.</p>
            </td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e690 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e684 ">Data written to Amazon S3 and Snowflake (combined), including Snowflake Sync
              Out</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e687 ">
              <p>10 GB, or 10 million rows, of data per recipe run per output connector.</p>
              <p>50 GB
                per day (total for both). For example, if you push 40 GB of data to Snowflake, 10
                GB of allotted data remains to push to Amazon S3.</p>
              <p style="margin-bottom:0;">12 hour maximum amount of
                time each job can run.</p>
            </td>

            <td data-label="Can Add On?" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e690 ">Yes. The maximum is 300 GB per day.</td>

          </tr>
        </tbody>
      </table>

## Trending Data Limits

Trended datasets count toward the overall Data Pipelines platform limits, including the total number of rows.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6581e788">Value</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6581e791">Limit</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e788 ">Maximum number of trended datasets per user</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e791 ">
              <span id="sdp_limits__InsightsLimitValue_MaxTrendedDatasetsPerUser"><a name="sdp_limits__InsightsLimitValue_MaxTrendedDatasetsPerUser"><!-- --></a>5</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e788 ">Maximum number of rows per snapshot</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e791 ">
              <span id="sdp_limits__InsightsLimitValue_MaxRowsPerSnapshot"><a name="sdp_limits__InsightsLimitValue_MaxRowsPerSnapshot"><!-- --></a>100,000</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e788 ">Maximum number of rows in the report to be trended</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e791 ">500,000 for admins, 100,000 for non-admins</td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e788 ">Maximum total number of rows in a trended dataset</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e791 ">
              <p style="margin-bottom:0;">5,000,000</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e788 ">Maximum monthly number of rows for all snapshots per org</td>

            <td data-label="Limit" class="slds-cell-wrap" style="vertical-align:top;" headers="d6581e791 ">
              <span id="sdp_limits__InsightsLimitValue_MaxMonthlyRowsAllSnapshotsPerOrg"><a name="sdp_limits__InsightsLimitValue_MaxMonthlyRowsAllSnapshotsPerOrg"><!-- --></a>40
                million</span>
            </td>

          </tr>
        </tbody>
      </table>

## External Data Limits

 
| Value | Limit |
| --- | --- |
| Maximum file size per external data uploads | 40 GB |
| Maximum file size for all external data uploads in a rolling 24-hour period | 50 GB |
| Maximum number of external data jobs per dataset that can be run in a rolling 24-hour period\* | 50 |
| Maximum number of characters in a field | 32,000 |
| Maximum number of fields in a record | 5,000 (including up to 1,000 date fields) |
| Maximum number of characters for all fields in a record | 400,000 |

\*When you have both CRM Analytics and Data Pipelines licenses, the limit value stacks.

## Service Protection Limits

  
| Value | Limit | Can Add On? |
| --- | --- | --- |
| Maxiumum concurrent API calls per org | 250 | No |
| Maxiumum concurrent queries per org | 5 | No |
| Maxiumum concurrent queries per user | 5 | No |
| Maximum API calls per hour per user | 10,000 | No |
| Maximum average number of values per multivalue field | 100 | No |

Service protection limits protect the Data Pipelines service from excessive loads.

## Queries for Data Pipelines Limits

  
| Value | Limit | Can Add On? |
| --- | --- | --- |
| Query calls per org per month | 30,000 | Yes |
| Rows returned per query | 10,000 | No |
| Maximum columns returned | 10 | No |
| Concurrent queries per org | 25 | Yes. The maximum is 50. This limit is shared between CRM Analytics and Queries for Data Pipelines if you purchased both. |
| Concurrent queries per user | 5 | Yes. The maximum is 10. This limit is shared between CRM Analytics and Queries for Data Pipelines if you purchased both. |
| Assignable user licenses | 100 | Yes |

Data Pipelines enforces the API, dataset field, data sync, recipe, external data, query, and direct data limits enforced by CRM Analytics. For cases where Data Pipelines and CRM Analytics specify different limits for the same feature, the Data Pipelines limits take precedence.

#### See Also

- [CRM Analytics Limits](https://help.salesforce.com/articleView?id=analytics.bi_limits.htm&type=5&language=en_US)
- [How Salesforce Data Pipelines and CRM Analytics Work Together](https://help.salesforce.com/s/articleView?id=xcloud.sdp_interoperability.htm&release=264.0.0&type=5 "CRM Analytics and Salesforce Data Pipelines are unique products, but settings, limits, and assets sometimes are shared or interrelated when you use both products. These features are shared when you use Salesforce Data Pipelines.")
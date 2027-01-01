---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cd5d295df3b668d6e8988aa40918c25cf5872d1199ec44e262d8ddf9ca7c6b4
title: Export Workflow Data with Export Jobs in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_export_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceca1bcbf3aa8fd6d9f54481aba606f5ea2ed568146e4a4c6ad53457a118f06e
description: Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.
products:
  - Cross Cloud
release: "264"
---
# Export Workflow Data with Export Jobs in Regrello

Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d9754e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d9754e37 ">
            <p>This feature is a workspace that's external to your Salesforce org and requires a
              Regrello license.</p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## About Export Jobs

An export job sends your workflow data to an external analytics destination on a recurring schedule. To find a job, open the **Admin** page and then the **Export Jobs** tab. Creating and managing jobs requires the Admin role.

## How Exports Run

- Exports run automatically, once an hour. There's no manual trigger.
- The first run sends everything. A new job backfills all of your existing workflow data on its first successful run.
- Later runs send only records that changed since the last successful run. Salesforce Data 360 and Snowflake update matching records in place. File destinations write a new file set for each run.
- Each run is recorded. Open a job to see its **Export runs** table, which shows every run's status, when it ran, and how many rows and bytes were delivered.

A run ends in one of three states.

 
| Status | Meaning |
| --- | --- |
| Success | Data was delivered. |
| Skipped | The run was deliberately deferred, usually because the destination was still processing a previous run. The next scheduled run retries the data after that job finishes. |
| Failure | Something went wrong. Click **View Error** for details. Failures can result from Export Job configuration issues, or unexpected system errors. |

## Destinations

 
| Destination | Setup guide |
| --- | --- |
| Salesforce Data 360 | [Set Up an Export Job to Salesforce Data 360](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_data_cloud.htm&release=264.0.0&type=5 "Connect Regrello to Salesforce Data 360 so that workflow data is exported into Data 360 on a recurring schedule through the Ingestion API.") |
| Azure Blob Storage | [Set Up an Export Job to Azure Blob Storage](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_azure_blob_storage.htm&release=264.0.0&type=5 "Connect Regrello to Microsoft Azure Blob Storage to export workflow data into a container on a recurring schedule, ready for your data lake, warehouse, or analytics tools.") |
| Google Cloud Storage | [Set Up an Export Job to Google Cloud Storage](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_google_cloud_storage.htm&release=264.0.0&type=5 "Connect Regrello to Google Cloud Storage to export workflow data into a bucket on a recurring schedule, ready for your data lake, warehouse, or analytics tools.") |
| AWS S3 | [Set Up an Export Job to AWS S3](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_aws_s3.htm&release=264.0.0&type=5 "Connect Regrello to Amazon S3 to export workflow data into a bucket on a recurring schedule, ready for your data lake, warehouse, or analytics tools.") |
| Snowflake (Key Pair) | [Set Up an Export Job to Snowflake with Key Pair Authentication](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_snowflake_key_pair.htm&release=264.0.0&type=5 "Connect Regrello to Snowflake with an RSA key pair to export workflow data into a table on a recurring schedule.") |
| Snowflake (Okta OAuth) | [Set Up an Export Job to Snowflake with Okta OAuth Authentication](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_snowflake_okta_oauth.htm&release=264.0.0&type=5 "Connect Regrello to Snowflake with Okta OAuth to export workflow data into a table on a recurring schedule.") |

Each destination has its own prerequisites and credentials. Follow its setup guide before you create the job. You configure the destination system first, and then enter the resulting connection details into Regrello.

## Delivery Types

Every job has a delivery type that determines the shape of the exported rows. Select the type that matches how you intend to query the data.

  
|   | Flattened | Aggregated |
| --- | --- | --- |
| One row per | Workflow, stage, task, and field | Workflow |
| Columns | 60+, all simple values | ~25 |
| Nested data | None | Stages, tasks, and fields are nested inside the `stages` and `workflow_fields` columns |
| Row count | Large | Small |

**Flattened** is the default and the right choice for most reporting. Because every column holds a simple value, the data works directly with SQL queries, joins, filters, and BI tools without any unpacking. The tradeoff is volume. A workflow with many tasks and fields produces many rows, and workflow-level values such as status and creator repeat on each row.

**Aggregated** keeps one compact row per workflow, with its stages, tasks, and fields nested inside two columns. It suits consumers that can parse nested structures and want workflow-level records. It's a poor fit for destinations that store data as flat tables, including Salesforce Data 360, because the nested columns arrive as opaque text that you can't query field by field.

Both delivery types include two columns that Regrello adds. The `record_id` column is the stable identifier used by destinations that update rows in place, and the `schema_version` column identifies the export format that produced the row.

## Manage a Job

On the **Admin** page, open the **Export Jobs** tab and select a job.

- Pause or resume a job with the **Enabled** switch. Disabling a job stops exports until you re-enable it, and re-enabling resumes on the next scheduled run. Disabling doesn't delete anything.
- **Rotate secrets** to replace a job's secret credentials, such as an access key, private key, or client secret. Leave a secret blank to keep its current value. The new values are tested against the destination before they're saved, and the job's configuration and export-run history are kept.
- Delete a job from the **Delete this job** section. You're asked to type the job name to confirm. Deleting permanently removes the job and its export-run history, and this action can't be undone. Data already delivered to the destination isn't affected.

Jobs can't be edited after they're created. This includes the job name, the delivery type, and the connection details other than secrets. To change any of them, delete the job and create a new one.

Recreating a job pointed at the same destination and delivery type re-exports all your workflow data. Salesforce Data 360 and Snowflake update matching rows by stable identifier. File destinations write new files, so downstream processing must reconcile records by `record_id`.

- **[Set Up an Export Job to Salesforce Data 360](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_data_cloud.htm&release=264.0.0&type=5)**  
    Connect Regrello to Salesforce Data 360 so that workflow data is exported into Data 360 on a recurring schedule through the Ingestion API.
- **[Set Up an Export Job to Azure Blob Storage](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_azure_blob_storage.htm&release=264.0.0&type=5)**  
    Connect Regrello to Microsoft Azure Blob Storage to export workflow data into a container on a recurring schedule, ready for your data lake, warehouse, or analytics tools.
- **[Set Up an Export Job to Google Cloud Storage](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_google_cloud_storage.htm&release=264.0.0&type=5)**  
    Connect Regrello to Google Cloud Storage to export workflow data into a bucket on a recurring schedule, ready for your data lake, warehouse, or analytics tools.
- **[Set Up an Export Job to AWS S3](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_aws_s3.htm&release=264.0.0&type=5)**  
    Connect Regrello to Amazon S3 to export workflow data into a bucket on a recurring schedule, ready for your data lake, warehouse, or analytics tools.
- **[Set Up an Export Job to Snowflake with Key Pair Authentication](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_snowflake_key_pair.htm&release=264.0.0&type=5)**  
    Connect Regrello to Snowflake with an RSA key pair to export workflow data into a table on a recurring schedule.
- **[Set Up an Export Job to Snowflake with Okta OAuth Authentication](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_snowflake_okta_oauth.htm&release=264.0.0&type=5)**  
    Connect Regrello to Snowflake with Okta OAuth to export workflow data into a table on a recurring schedule.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d13edf57539d5e61d66ec9a792edc155253ed460aef5cfaee9c719644dbbb161
title: Set Up an Export Job to Google Cloud Storage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_export_job_google_cloud_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_google_cloud_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76d4892c073460591a17c2c302bc0716fc57981f587b9a1e26e917d87bfdf0f0
description: Connect Regrello to Google Cloud Storage to export workflow data into a bucket on a recurring schedule, ready for your data lake, warehouse, or analytics tools.
products:
  - Cross Cloud
release: "264"
---
# Set Up an Export Job to Google Cloud Storage

Connect Regrello to Google Cloud Storage to export workflow data into a bucket on a recurring schedule, ready for your data lake, warehouse, or analytics tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d25691e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d25691e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d25691e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25691e73 ">To create and manage export jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25691e73 ">Admin role</td>

          </tr>
        </tbody>
      </table>

You need:

- A Google Cloud project, and a Cloud Storage bucket within it that receives the export. Create the bucket ahead of time; Regrello writes into an existing bucket and doesn't create one for you.
- A service account with write access to that bucket, and a JSON key for it. The service account needs a role that can create objects in the bucket, such as Storage Object Admin (`roles/storage.objectAdmin`). Storage Object Admin or Storage Object User (`roles/storage.objectUser`) is sufficient if you only need to add new files.

The service account key embeds the account's identity and credential, so you don't enter an account name or password separately.

This is a two-step process. The first step occurs in Google Cloud, and the second occurs in Regrello.

1. In Google Cloud, prepare a bucket and a service account that can write to it, and download the service account's JSON key.
2. Create an export job in Regrello.

Set aside about 15 minutes, and keep your project ID, bucket name, and service account key handy. You enter them into Regrello at the end.

If you're new to export jobs, see [Export Workflow Data with Export Jobs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5 "Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.") as it covers how they run, what the delivery types mean, and how to manage a job once it exists.

#### See Also

- [Google Cloud Storage documentation](https://cloud.google.com/storage/docs)
- [Create a bucket](https://cloud.google.com/storage/docs/creating-buckets)
- [Create and delete service account keys](https://cloud.google.com/iam/docs/keys-create-delete)
- [IAM roles for Cloud Storage](https://cloud.google.com/storage/docs/access-control/iam-roles)

## 1\. Get Your Bucket and Service Account Key

1. Get your bucket and service account key. In the [Google Cloud console](https://console.cloud.google.com), select or create the project that owns the bucket. Note the Project ID and not the display name. You type it into Regrello in Step 2.
2. Open **Cloud Storage** > **Buckets** and create a bucket to receive the export, for example `afoworkflows`. Note the name exactly. You type it into Regrello in Step 2.
3. Create a service account and grant it write access to the bucket. Open **IAM & Admin** > **Service Accounts**, click **Create service account**, and grant it a role that can write objects to the bucket, such as Storage Object Admin.
    
    You can scope the grant to the single bucket from the bucket's **Permissions** tab rather than the whole project.
4. Create a JSON key for the service account. Open the service account, go to **Keys**, click **Add key** > **Create new key**, select **JSON**, and download the file. Its contents are the value that you paste into Regrello in Step 2.
    
    Treat the service account key like a password. The JSON key grants write access to your bucket. Keep it out of email, chat, and tickets, and share it only through your organization's secret-management channel. If it's ever exposed, delete the key in Google Cloud and create a new one.
5. In the navigation sidebar, click **Admin**.

## 2\. Create the Export Job

Have these three values ready.

Values to Have Ready  
| Value | Where to find it |
| --- | --- |
| Project ID | The project ID from Step 1 |
| Bucket name | The bucket from Step 1, for example `afoworkflows` |
| Service account key | The JSON key file downloaded in Step 1 |

1. In Regrello, on the Admin page, open the **Export Jobs** tab and click **Add export job**.
2. For **Destination**, select **Google Cloud Storage**.
3. Enter a **Job name**, or keep the suggested one.
    
    Names use up to 63 lowercase letters, numbers, and hyphens, and must start with a letter or number. Spaces and other characters become hyphens as you type. The name must be unique within your workspace.
4. Click **Continue**.
5. Fill in the connection fields.
    
    Connection Fields  
    | Field | Value |
    | --- | --- |
    | Project ID | The ID of the Google Cloud project that owns the bucket. |
    | Bucket Name | The name of the Google Cloud Storage bucket that receives the export. |
    | Service Account Key | The full service-account JSON key with write access to the bucket. Paste the entire contents of the JSON file. |
    | Delivery type | Select Flattened for one row per workflow, stage, task, and field, or Aggregated for one nested row per workflow. |
    
    The service account key is stored encrypted and is never shown again after the job is created.
6. Click **Test and continue**.
    
    Regrello uploads an empty object to the bucket's fixed `_TEST` key, reads it, and deletes it. If an object with that key already exists, the test overwrites and then deletes it. A failed test can leave the test object behind. The wizard only advances if the test succeeds. See the Troubleshooting section below for more details.
7. Review the summary and click **Create export job**.

## What Happens After the Job Is Created

Exports run automatically once an hour. Monitor your runs on the Admin page, in the **Export Jobs** tab, and then select your job. For the schedule and run statuses, see [Export Workflow Data with Export Jobs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5 "Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.").

Because Cloud Storage holds files rather than database rows, each run writes a new set of files to your container instead of updating rows in place. The first run backfills all of your existing workflow data, and each later run writes only the records that changed since the last successful run. Files are named with the run's date and time, so runs land in distinct files rather than overwriting each other. Your downstream analytics reconcile the latest state from these files, matching on the `record_id` column that Regrello adds to every row.

Files are written as gzip-compressed Parquet to the root of your container, with names like `workflows_flattened_202610121400_part0.parquet.gzip`. To confirm data is arriving, browse the container in the Google Cloud console after a successful run.

## Troubleshooting

  
| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Service account key is rejected in the form | The value isn't a valid Google service-account JSON key | Paste the entire contents of the JSON key file. It must be valid JSON with a `"type": "service_account"` field. Copy the entire key rather than assembling it by hand. |
| Connection test fails | The service account can't write to the bucket, or the key is invalid or disabled | Confirm the service account has a role that can write objects to the bucket (for example Storage Object Admin), and that the key hasn't been deleted or disabled in Google Cloud. |
| Connection test fails with a bucket error | The bucket name is misspelled, the bucket doesn't exist, or it's in a different project | Create the bucket first, enter its name exactly as it appears in the console, and confirm the Project ID owns that bucket. |
| No files appear in the bucket | The delta run had nothing to send, or you're looking at the wrong bucket | An hourly run with no changes is a zero-count success and writes no files. Confirm the bucket name matches the job, and check the Export runs table for the run's row and byte counts. |
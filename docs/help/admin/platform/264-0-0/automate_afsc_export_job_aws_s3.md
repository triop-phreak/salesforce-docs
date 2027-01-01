---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37f3bd04819f546ba10c376bb95c3c9ed92cb45fa61bf61687c053397f57d661
title: Set Up an Export Job to AWS S3
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_export_job_aws_s3.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_aws_s3.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b4a74ed983386df831c8bd7347f6c0495a19c3f4a6647b49ece14d7e4903b83
description: Connect Regrello to Amazon S3 to export workflow data into a bucket on a recurring schedule, ready for your data lake, warehouse, or analytics tools.
products:
  - Cross Cloud
release: "264"
---
# Set Up an Export Job to AWS S3

Connect Regrello to Amazon S3 to export workflow data into a bucket on a recurring schedule, ready for your data lake, warehouse, or analytics tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d27414e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d27414e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d27414e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27414e73 ">To create and manage export jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27414e73 ">Admin role</td>

          </tr>
        </tbody>
      </table>

You need an existing S3 bucket and an IAM user with an access key. Regrello doesn't create the bucket. The IAM user needs `s3:PutObject`, `s3:GetObject`, and `s3:DeleteObject` on the bucket objects.

This is a two-step process. First configure AWS, and then create the export job in Regrello.

1. In AWS, prepare an S3 bucket and an IAM user that can write to it, and create an access key.
2. Create an export job in Regrello.

If you're new to export jobs, see [Export Workflow Data with Export Jobs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5 "Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.").

## 1\. Get Your Bucket and Access Key

1. In the AWS Management Console, create or select an S3 bucket. Note its name and AWS Region, such as `us-east-1`.
2. In IAM, create a policy that allows `s3:PutObject`, `s3:GetObject`, and `s3:DeleteObject` on the bucket objects, for example `arn:aws:s3:::afoworkflows/*`.
    
    Scope the policy to the bucket.
3. Create an IAM user for the export and attach the policy. The user doesn't need console access.
4. Create an access key for the user. Copy the access key ID and secret access key.
    
    Treat the secret access key like a password. If exposed, create a new key, rotate the job secret, and delete the old key.

## 2\. Create the Export Job in Regrello

Have these values ready.

 
| Value | Where to Find It |
| --- | --- |
| Bucket name | The bucket from Step 1. |
| Region | The bucket's AWS Region from Step 1. |
| Access key ID and secret access key | The access key from Step 1. |

1. In the navigation sidebar, click **Admin**.
2. Click **Export Jobs** and then **Add export job**.
3. For **Destination**, select **AWS**.
4. Enter a unique job name and click **Continue**.
    
    Names use lowercase letters, numbers, and hyphens and must be unique in the workspace.
5. Fill in the connection fields.
    
     
    | Field | Value |
    | --- | --- |
    | Bucket Name | The S3 bucket name. |
    | Region | The bucket's AWS Region. |
    | Access Key ID | The IAM user's access key ID. |
    | Secret Access Key | The IAM user's secret access key. |
    | Delivery type | Select Flattened for one row per workflow, stage, task, and field, or Aggregated for one nested row per workflow. |
    
    The access key values are stored encrypted and aren't shown again after the job is created.
6. Click **Test and continue**.
    
    Regrello writes, reads, and deletes a `_TEST` object. The wizard advances only if the test succeeds.
7. Review the summary and click **Create export job**.

## What Happens After the Job Is Created

Exports run automatically once an hour. Each run writes gzip-compressed Parquet files to the bucket. The first successful run backfills workflow data; later runs write changed records. Downstream processing must reconcile file sets by `record_id`.

## Troubleshooting

  
| Symptom | Likely Cause | Fix |
| --- | --- | --- |
| Connection test fails with AccessDenied or Forbidden | The access key is invalid or lacks bucket permissions. | Confirm the key is active and the policy allows PutObject, GetObject, and DeleteObject on bucket objects. |
| Connection test fails with NoSuchBucket or a Region error | The bucket name or Region is wrong. | Enter the bucket name and Region exactly as shown in AWS. |
| No files appear in the bucket | The run had no changed records or the wrong bucket is being viewed. | Confirm the bucket name and review the Export runs table for row and byte counts. |
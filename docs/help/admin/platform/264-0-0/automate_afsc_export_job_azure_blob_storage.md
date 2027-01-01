---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1209e79d3fdeb7926d667c574b315a7fdb534901163703e9fd18c7f5999a5e68
title: Set Up an Export Job to Azure Blob Storage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_export_job_azure_blob_storage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_azure_blob_storage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90fd5843366033485d50ef4d44dfc9c6cf5c43561d125dee40423a5d1b451c0a
description: Connect Regrello to Microsoft Azure Blob Storage to export workflow data into a container on a recurring schedule, ready for your data lake, warehouse, or analytics tools.
products:
  - Cross Cloud
release: "264"
---
# Set Up an Export Job to Azure Blob Storage

Connect Regrello to Microsoft Azure Blob Storage to export workflow data into a container on a recurring schedule, ready for your data lake, warehouse, or analytics tools.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d20042e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e39 ">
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d20042e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e73 ">To create and manage export jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20042e73 ">Admin role</td>

          </tr>
        </tbody>
      </table>

This is a two-step process. The first step occurs in Azure, and the second occurs in Regrello.

1. In Azure, prepare a storage account and container, and copy a connection string.
2. Create an export job in Regrello.

If you're new to export jobs, see [Export Workflow Data with Export Jobs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5 "Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.") for how exports run, how delivery types differ, and how to manage a job.

#### See Also

- [Azure Blob Storage documentation](https://learn.microsoft.com/azure/storage/blobs/)
- [Configure Azure Storage connection strings](https://learn.microsoft.com/azure/storage/common/storage-configure-connection-string)
- [Grant limited access with shared access signatures (SAS)](https://learn.microsoft.com/azure/storage/common/storage-sas-overview)
- [Create an Azure storage account](https://learn.microsoft.com/azure/storage/common/storage-account-create)

## Step 1: Get Your Container and Connection String

1. In the [Azure portal](https://portal.azure.com/), open or create a storage account.
2. Under **Data storage**, open **Containers** and create a container to receive the export, for example `afoworkflows`. Note the name exactly. You type it into Regrello in Step 2.
3. Get a connection string with read, write, create, and delete access to the container.
    
     
    | Option | Where to Find It |
    | --- | --- |
    | Account-key connection string | On the storage account, under Security + networking, open **Access keys** and copy a Connection string. It contains `AccountKey=`. |
    | Shared access signature (SAS) | On the storage account, open the **Shared access signature**, grant at least Write permission scoped to the Blob service, generate the SAS, and use the Connection string it produces. It contains `SharedAccessSignature=`. |
    
    Treat the connection string like a password. It embeds a credential that can write to your storage account. Keep it out of email, chat, and tickets, and share it only through your organization's secret-management channel. A SAS-based connection string lets you scope and time-box the access you grant.

## Step 2: Create the Export Job in Regrello

1. In the navigation sidebar, click **Admin**.
2. Have the container name and connection string ready.
    
     
    | Value | Where to Find It |
    | --- | --- |
    | Container name | The container from Step 1, for example `afoworkflows`. |
    | Connection string | The connection string from Step 1. |
3. Click the **Export Jobs** tab and then click **Add export job**.
4. For **Destination**, select **Azure Blob Storage**.
5. Enter a unique job name, or keep the suggested name.
    
    Names use up to 63 lowercase letters, numbers, and hyphens, and must start with a letter or number. Spaces and other characters become hyphens as you type. The name must be unique within your workspace.
6. Click **Continue**.
7. Fill in the connection fields.
    
     
    | Field | Value |
    | --- | --- |
    | Container Name | The container from Step 1, for example `afoworkflows`. |
    | Connection String | The connection string from Step 1. It must contain either `AccountKey=` or `SharedAccessSignature=`. |
    | Delivery type | Select Flattened for one row per workflow, stage, task, and field, or Aggregated for one nested row per workflow. |
    
    The connection string is stored encrypted and is never shown again after the job is created.
8. Click **Test and continue**.
    
    Regrello uses the connection string to confirm it can reach the container. The wizard only advances if the test succeeds. If it fails, a **Connection test failed** message explains why. See the Troubleshooting section below for more details.
9. Review the summary and click **Create export job**.

## What Happens After the Job Is Created

Exports run automatically once an hour. Monitor your runs on the Admin page, in the **Export Jobs** tab, and then select your job. See [Export Workflow Data with Export Jobs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5 "Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.") for what each run status means and how to pause or delete a job.

Because Blob Storage holds files rather than database rows, each run writes a new set of files to your container instead of updating rows in place. The first run backfills all of your existing workflow data, and each later run writes only the records that changed since the last successful run. Files are named with the run's date and time, so runs land in distinct files rather than overwriting each other. Your downstream analytics reconcile the latest state from these files, matching on the `record_id` column that Regrello adds to every row.

Files are written as gzip-compressed Parquet to the root of your container, with names like `workflows_flattened_202610121400_part0.parquet.gzip`. To confirm data is arriving, browse the container in the Azure portal after a successful run.

## Troubleshooting

  
| Symptom | Likely Cause | Fix |
| --- | --- | --- |
| Connection string is rejected in the form | The string doesn't carry a credential. | Use a connection string that contains either `AccountKey=` or `SharedAccessSignature=`. Copy it whole from the Azure portal rather than assembling it by hand. |
| Connection test fails | The connection string is expired or invalid, or its credential can't write to the container. | Regenerate the connection string in Azure. For a SAS, confirm it hasn't expired and grants Write on the Blob service. Confirm the credential has write access to the container. |
| Connection test fails with a container error | The container name is misspelled, or the container doesn't exist. | Create the container in Azure first, and enter its name exactly as it appears in the portal. |
| No files appear in the container | The delta run had nothing to send, or you're looking at the wrong container. | An hourly run with no changes is a zero-count success and writes no files. Confirm the container name matches the job, and check the Export runs table for the run's row and byte counts. |
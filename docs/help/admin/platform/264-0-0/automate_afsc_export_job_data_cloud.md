---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9908af0b153f938ed99b5a0129f14ee084dd46849725aed7dd4cf6cc0036cce4
title: Set Up an Export Job to Salesforce Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_export_job_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_job_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 805c21d3617e4113ddba8f164ffde41971300f85842c47acc9204433c676e07d
description: Connect Regrello to Salesforce Data 360 so that workflow data is exported into Data 360 on a recurring schedule through the Ingestion API.
products:
  - Cross Cloud
release: "264"
---
# Set Up an Export Job to Salesforce Data 360

Connect Regrello to Salesforce Data 360 so that workflow data is exported into Data 360 on a recurring schedule through the Ingestion API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d11393e39">License Required</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d11393e39 ">
              <p>This feature is a workspace that’s external to your Salesforce org and requires
                a Regrello license. </p>
              <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
                executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d11393e73">Role or Access Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11393e73 ">To create local External Client Apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11393e73 ">Create, edit, and delete External Client Apps</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11393e73 ">To access Salesforce Data in Regrello:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11393e73 ">A Run-As user who has a Data 360 license and access to the data you want Regrello to
              use. Regrello uses this user's permissions to access Salesforce Data 360.</td>

          </tr>
          <tr class="">
            <td data-label="Role or Access Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11393e73 ">Create and manage export jobs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11393e73 ">Admin Role</td>

          </tr>
        </tbody>
      </table>

Before you begin, request the schema file agentforce-operations-export-schema.yaml from your Regrello contact.

This is a four-step process. The first three steps occur in Salesforce Setup, and the last one occurs in Regrello.

1. Create an External Client App so Regrello can authenticate to your org.
2. Create an Ingestion API connector and upload the Regrello schema.
3. Create and deploy a data stream, using `record_id` as its primary key.
4. Create an export job in Regrello.

Set aside about 30 minutes, and keep this page open. You copy several values from Salesforce into Regrello at the end.

If you're new to export jobs, see [Export Workflow Data with Export Jobs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5 "Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.") as it covers how they run, what the delivery types mean, and how to manage a job once it exists.

#### See Also

- [Ingestion API Overview](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api_overview.htm&type=5&language=en_US)
- [Create an External Client Application for Data 360 Ingestion API](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api_connected_app.htm&type=5&language=en_US)
- [Set Up Ingestion API Connector](https://help.salesforce.com/s/articleView?id=sf.c360_a_connect_an_ingestion_source.htm&type=5&language=en_US)
- [Create an Ingestion API Data Stream](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_an_ingestion_api_data_stream.htm&type=5&language=en_US)
- [Insert Records](https://help.salesforce.com/s/articleView?id=sf.c360_a_insert_records.htm&type=5&language=en_US)

## 1\. Create the External Client App

Regrello authenticates using the OAuth client-credentials flow. The External Client App issues the Consumer Key and Consumer Secret it uses.

For reference, see [Create an Ingestion API connected app](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api_connected_app.htm&type=5&language=en_US). The same OAuth settings apply to an External Client App.

1. In Salesforce Setup, open **App Manager** and click **New External Client App**.
2. Enable OAuth Settings.
3. Enter a callback URL. The client-credentials flow never uses it, but the form requires one. https://login.salesforce.com/services/oauth2/success works.
4. Add all three of these OAuth scopes.
    
     
    | Scope | Purpose |
    | --- | --- |
    | `cdp_ingest_api` | Write records through the Ingestion API |
    | `cdp_query_api` | Query ingested data |
    | `api` | Required for the Data 360 token exchange |
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)
    
    Note Include the plain `api` scope. `sfap_api` isn't a substitute. Without `api`, Regrello can't complete the Data 360 token exchange, and the connection test in Step 4 fails with an invalid subject token. This is the most common setup error.
5. Enable the Client Credentials Flow. Then open the app's Policies and assign a Run-As user. Without a Run-As user, no token can be issued.
6. Save, and then open OAuth Settings and select **Consumer Key and Secret**. Copy the Consumer Key and the Consumer Secret. You need both in Step 4.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)
    
    Note Treat the Consumer Secret like a password. Keep it out of email, chat, and tickets, and share it only through your organization's secret-management channel.

## 2\. Create the Ingestion API Connector.

For reference, see [Connect an Ingestion source](https://help.salesforce.com/s/articleView?id=sf.c360_a_connect_an_ingestion_source.htm&type=5&language=en_US).

1. In Data Cloud Setup, under **External Integrations**, open **Ingestion API**.
2. Click **New** and give the connector a name, for example afoworkflows. Note the name exactly as you enter it. You type it into Regrello in Step 4.
3. Upload agentforce-operations-export-schema.yaml, the file provided by your Regrello contact.
    
    Use the provided file rather than authoring your own. It's the canonical OpenAPI 3.0 contract between the two systems. It declares the exported objects, every column, and the type they carry, and it must match what Regrello sends. The file defines two objects.
    
     
    | Object | Contents |
    | --- | --- |
    | `WorkflowFlattened` | One all-scalar row per workflow, stage, task, and field. Recommended. |
    | `WorkflowAggregated` | One row per workflow, with nested stage, task, and field structures. |
    
    Select one now. You create a data stream for it in Step 3 and select the matching delivery type in Step 4. `WorkflowFlattened` is the recommended choice for Data 360. Its all-scalar rows map cleanly to a flat data lake object, while the aggregated object's nested structures collapse into opaque text.

## 3\. Create and Deploy the Data Stream

For reference, see [Create an Ingestion API Data Stream](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_an_ingestion_api_data_stream.htm&type=5&language=en_US).

1. In the App Launcher, open Data Cloud, select **Data Streams**, and click **New**.
2. Select **Ingestion API**, and then click **Next**.
3. Select the schema object you picked in Step 2, normally `WorkflowFlattened`.
4. Set Category to **Other**. This is transactional workflow data.
5. Set the primary key to `record_id`.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)
    
    Note `record_id` is a synthetic column that Regrello adds to every row. It's a stable hash of the row's identity. Because a flattened export has many rows per workflow, no business column is unique on its own. When a workflow or task changes and is exported again, its row is updated in place rather than duplicated.
6. Click **Deploy**.
    
    Once the stream deploys, the connector's status changes from **Needs Data Stream** to **In Use**. Ingestion calls return 404 until this happens, so confirm the status before you move on.

## 4\. Create the Export Job in Regrello

Have these four values ready.

 
| Value | Where to find it |
| --- | --- |
| Your org's My Domain URL | In Salesforce Setup, open **My Domain**, for example https://MYDOMAIN.my.salesforce.com |
| Ingestion API connector name | The connector name from Step 2, for example afoworkflows |
| Consumer Key | External Client App, Step 1 |
| Consumer Secret | External Client App, Step 1 |

1. In Regrello, on the Admin page, open the **Export Jobs** tab and click **Add export job**.
2. For Destination, select **Salesforce Data 360**.
3. Enter a Job name. Names use lowercase letters, numbers, and hyphens. Spaces become hyphens as you type, and the name must start with a letter or number. It must be unique within your workspace.
4. Click **Continue**.
5. Fill in the connection fields.
    
     
    | Field | Value |
    | --- | --- |
    | My Domain URL | Your org's My Domain URL. It must be an https:// Salesforce My Domain address. |
    | Ingestion API Connector Name | The connector name from Step 2, for example afoworkflows. |
    | Data Stream API Name | The schema object from Step 3, for example `WorkflowFlattened`. |
    | Consumer Key | The Consumer Key from Step 1. |
    | Consumer secret | The Consumer Secret from Step 1. |
    | Delivery type | Select **Flattened** for `WorkflowFlattened`, or **Aggregated** for `WorkflowAggregated`. It must match Step 3. |
    
    Both credentials are stored encrypted and are never shown again after the job is created.
6. Click **Test and continue**. Regrello connects to your org, authenticates with the credentials you entered, and confirms it can reach your org's Data 360 Ingestion API. The wizard only advances if the test succeeds. If it fails, a **Connection test failed** message explains why. See the Troubleshooting section below for more details.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)
    
    Note The test verifies your credentials and Data 360 access. It doesn't verify that the connector name and data stream API name you typed actually exist. A typo in either surfaces as a failed export run instead. Double-check both against Steps 2 and 3.
7. Review the summary and click **Create export job**.

## What Happens After the Job Is Created

Exports run automatically once an hour, upserting into your data stream on `record_id`. The first run backfills all existing workflow data, and later runs send only what changed. Monitor your runs on the Admin page, on the **Export Jobs** tab, and then select your job. For the schedule and run statuses, see [Export Workflow Data with Export Jobs in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_export_jobs.htm&release=264.0.0&type=5 "Send your Regrello workflow data to an external analytics destination on a recurring schedule, so you can report on it alongside the rest of your business data.").

To view the ingested data in Salesforce, open the App Launcher, select Data Cloud, open **Data Explorer**, and select the data lake object for your schema object. Ingestion is asynchronous, so allow a few minutes after a successful run.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_note.png)

Note If a run shows as **Skipped**, the most likely reason is that a previous Data 360 ingestion job for the same object was still processing. The next run picks the data up, and no action is needed.

## Troubleshooting

  
| Symptom | Likely cause | Fix |
| --- | --- | --- |
| Connection test fails with invalid subject token | The `api` scope is missing from the External Client App | Add the plain `api` scope, not `sfap_api`, and save. Also confirm that "Issue JSON Web Token (JWT)-based access tokens" is off. |
| Connection test fails, but the scopes look correct | The Run-As user isn't licensed or permissioned for Data 360, or no Run-As user is assigned | Assign a Run-As user in the app's Policies who is licensed for Data 360 and holds the **Data Cloud Architect** permission set, and confirm Data 360 is provisioned in the org. |
| My Domain URL is rejected in the form | The URL isn't an https:// Salesforce My Domain address | Use the form https://MYDOMAIN.my.salesforce.com. Don't use a Lightning, Experience Cloud, or login.salesforce.com URL, and don't include credentials in the URL. |
| Export runs fail with a 404 | The data stream isn't deployed, or the connector name or data stream API name is misspelled | Confirm the connector shows **In Use** in Salesforce, and then verify both names in the job against Steps 2 and 3. |
| Rows are duplicated instead of updated | The data stream's primary key isn't `record_id` | The primary key must be `record_id`. Recreate the data stream if needed. |
| Data 360 columns look empty or contain nested text | The delivery type doesn't match the data stream's object | **Flattened** pairs with `WorkflowFlattened`, and **Aggregated** pairs with `WorkflowAggregated`. |
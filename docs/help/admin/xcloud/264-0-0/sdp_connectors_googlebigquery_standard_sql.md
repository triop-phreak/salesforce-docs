---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9665724e658d7cfb4e44493b5ea33eca73c8137e33bffe1d2c8181516b96b996
title: Google BigQuery Standard SQL Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_googlebigquery_standard_sql.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_googlebigquery_standard_sql.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14c9ac9b7b926457f0fbac380fe339e448ddb755e84ad5bf17f991c7373f1800
description: Bring your large volumes of Google BigQuery data with standard SQL support into Salesforce Data Pipelines using the Google BigQuery Standard SQL connector.
products:
  - Cross Cloud
release: "264"
---
# Google BigQuery Standard SQL Connection

Bring your large volumes of Google BigQuery data with standard SQL support into Salesforce Data Pipelines using the Google BigQuery Standard SQL connector.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_important.png)

Important Use the [Google BigQuery for Legacy SQL Connection](https://help.salesforce.com/articleView?id=sdp_connectors_googlebigquery_settings.htm&language=en_US) instead of this connector if using legacy SQL.

## Create Connection

1. On the Data Manager Connections tab, click **New Connection**.
2. Click the name of the connector, and click **Next**.
3. Enter the connector settings.
4. To validate your settings and attempt to connect to the source, click **Save & Test**. If the connection fails, Salesforce Data Pipelines shows possible reasons.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6357e84">Connection Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6357e87">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e84 ">Connection Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e87 ">Identifies the connections. Use a convention that lets you easily distinguish
              between different connections.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e84 ">Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e87 ">API name for the connection. This name can’t include spaces. The API name is
              used in your recipes to reference data extracted through this connection. You can’t
              change the developer name after you create the connection.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e84 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e87 ">Description</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e84 ">Schema</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e87 ">Name of the Google BigQuery Dataset ID you’re connecting to.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e84 ">Private Key</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e87 ">Enter the <code>private_key</code> value from the JSON
              file. </td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e84 ">Client Email</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e87 ">
              <p>Enter the <code>client_email</code> value from the JSON
                file.</p>
              <p style="margin-bottom:0;">Don’t include <code>"private_key": "-----BEGIN
                    PRIVATE KEY-----"</code> at the start of the key, and <code>\n-----END PRIVATE KEY-----\n"</code> at the
                end.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e84 ">Project ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e87 ">
              <p>Enter the <code>project_id</code> value from the JSON
                file.</p>
              <p style="margin-bottom:0;">If you have multiple projects with the same service account, enter the ID
                of the project containing the dataset that you want to connect to.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e84 ">Billing Project ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e87 ">The ID for the Cloud Billing account you want this connection’s activity
              charged to.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e84 ">Use Storage API</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6357e87 ">
              <p>Optional setting. </p>
              <p><samp class="parmname">True</samp>: Uses the Google BigQuery
                Storage Read API. See <a href="https://cloud.google.com/bigquery/docs/reference/storage" target="_blank">Google’s BigQuery Storage Read API</a> documentation to
                understand your expected consumption, and <a href="https://cloud.google.com/bigquery/pricing#storage-api" target="_blank">Google’s data extraction pricing</a> for additional cost
                information. </p>
              <p style="margin-bottom:0;"><samp class="parmname">False</samp>: Uses the Direct extract mode. This
                mode has a data limit of 10MB. </p>
            </td>

          </tr>
        </tbody>
      </table>

## Google BigQuery Standard SQL Connector Considerations

Keep these behaviors in mind when working with the Google BigQuery Standard SQL connector.

- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- The connector can sync up to 100 million rows or 50 GB per object, whichever limit is reached first.
- Staging mode is supported. Direct mode isn’t supported.
- BigQuery tables using data integrated from Google Drive aren’t supported. The Google Drive data must be moved into BigQuery.
- The connector doesn’t flatten nested fields. When previewing nested data before load, only the top-level fields are shown.

Temporary Destination Tables

The connector creates temporary destination tables in BigQuery to stage data before serving it to the client. The connector names these tables in the format EA\_TEMP\_<5-character random string>\_<objectName>. Tables are usually deleted automatically. To avoid incurring extra data storage costs on Google BigQuery, check that all temporary tables have been deleted, and manually delete any tables that haven’t been deleted.

Table Support

The Google BigQuery Standard SQL connector supports Standard SQL Tables, Legacy SQL Tables, and Standard SQL Views, but doesn’t support Legacy SQL Views.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca76d30713994fc5b1c86d901fe2e2be8554961631bc67b3c2a9fa1e7c66e748
title: Amazon Redshift Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_redshift_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_redshift_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2d4de217aaff2ebe531217c607bc80f9db6d436461a5c99acf51ff63f37991e
description: Create a remote connection using the Amazon Redshift connector to sync data from Amazon Redshift to CRM Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Amazon Redshift Connection

Create a remote connection using the Amazon Redshift connector to sync data from Amazon Redshift to CRM Analytics.

## Connection Requirements

Before you create an Amazon Redshift connection, ensure that the Redshift cluster that you’re connecting to is SSL enabled. For more information about using SSL, see [Configure Security Options for Connections](http://docs.aws.amazon.com/redshift/latest/mgmt/connecting-ssl-support.html) in Amazon Web Services documentation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note SHA256 encryption isn't supported for the certificate bundle. You must use MD5 encryption.

## Create the Connection

1. On the Data Manager Connections tab, click **New Connection**.
2. Click the name of the connector, and click **Next**.
3. Enter the connector settings.
4. To validate your settings and attempt to connect to the source, click **Save & Test**. If the connection fails, CRM Analytics shows possible reasons.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:80%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153592e88">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d153592e91">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e88 ">Connection Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e91 ">Identifies the connections. Use a convention that lets you easily distinguish
              between different connections.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e88 ">Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e91 ">API name for the connection. This name can’t include spaces. The API name is
              used in your recipes to reference data extracted through this connection. You can’t
              change the developer name after you create the connection.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e88 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e91 ">Description</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e88 ">Username</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e91 ">User name for your Amazon Redshift account.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e88 ">Number Of Nodes in Cluster</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e91 ">The number of nodes in the Amazon Redshift cluster.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e88 ">Schema</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e91 ">Your Amazon Redshift schema name. Only objects that exist within this schema
              are available for sync.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e88 ">Cluster Node Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e91 ">Node type of the Amazon Redshift cluster.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e88 ">JDBC URL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e91 ">
              <p>Your
                Amazon Redshift connection URL. Enter in the format:
                <kbd>jdbc:redshift://&lt;cluster&gt;.&lt;hostname&gt;.&lt;region&gt;.redshift.amazonaws.com:&lt;port&gt;/&lt;database&gt;</kbd>
                For help finding your URL, see Amazon Web Services’ <a href="http://docs.aws.amazon.com/redshift/latest/mgmt/configure-jdbc-connection.html#obtain-jdbc-url" target="_blank">Obtain the JDBC URL</a>. Use the exact URL
                specified in the cluster database properties. For example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>jdbc:redshift://examplecluster.cke7ebis04kb.us-west-2.redshift.amazonaws.com:5631/dev</code></pre>
              <p>
                Serverless JDBC URLs are also supported. For example:
              </p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>jdbc:redshift:User=admin;Password=admin;Server=default.xxxxxxxxxx.us-east.2.redshift-serverless.amazonaws.com;Port=5439;Database=dev;</code></pre>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e88 ">Password</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e91 ">Password for your Amazon Redshift account.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e88 ">S3 Bucket Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d153592e91 ">The name of your Amazon S3 bucket. Optional.</td>

          </tr>
        </tbody>
      </table>

## Filter Data Synced to CRM Analytics

Exclude unnecessary or sensitive data from syncing to CRM Analytics with data sync filters. Filters run on the source object and speed up data sync by pulling only the data you need into CRM Analytics.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note If you expect to use excluded data in the future, use a recipe filter to limit the data written to a dataset instead of a data sync filter.

1. From Data Manager, click the **Connections** tab.
2. Select the connection associated with the object to filter.
3. Click the name of the object to filter.
4. Click **Data Sync Filter**.
5. Enter the filter.
6. Click **Save**.

For the Amazon Redshift connector, enter a filter in the syntax described in the [Amazon Redshift help](https://docs.aws.amazon.com/redshift/latest/dg/r_conditions.html).

## Amazon Redshift Connector Considerations

Keep these behaviors in mind when working with the Amazon Redshift connector.

- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- The connector can sync up to 100 million rows or 50 GB per object, whichever limit is reached first. When using the connector, Salesforce Government Cloud org data is protected in transit with advanced encryption and can sync up to 10 million rows or 5 GB for each connected object, whichever limit is reached first.
- Ensure that the Redshift cluster that you’re connecting to is SSL enabled. For more information about using SSL, see [Configure Security Options for Connections](http://docs.aws.amazon.com/redshift/latest/mgmt/connecting-ssl-support.html) in Amazon Web Services documentation.
- While connecting to a Redshift view, the field picker appears empty when a field’s length exceeds 32,000 characters and the source data table and view are in different database schemas. Decrease the field length in Redshift, or move the table and view to the same schema.
- When syncing a Redshift object, the job quits when the query takes longer than the 60-minute threshold or when Redshift can't send any data within a 20-minute window. Make sure the Redshift instance is sized properly to send data in the 20-minute window.
- Although allowing designated IPs isn’t usually the preferred or recommended practice in most cases, you must make your Redshift node available to Salesforce data centers with [these IP ranges](https://help.salesforce.com/articleView?id=000321501&type=1&mode=1&language=en_US). Nodes in a VPC or behind a firewall aren’t supported.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important

When you run a sync job on a Redshift object using the legacy connector, the Redshift data is first staged in an Amazon S3 bucket and then pulled from the S3 bucket into CRM Analytics. To enable the connector to access the data, specify the name of the bucket, its secret access key, and its access key ID in the connection settings. You can only sync data included in the specified Amazon S3 bucket. The new connector version doesn’t use Amazon S3.

Additional Settings Required for Legacy Connector  
| Setting | Description |
| --- | --- |
| Master Symmetric Key | Optional. Your Amazon S3 master symmetric key used to enable client-side data encryption. This must be a 256-bit AES encryption key in Base64 format. |
| AWS Secret Access Key | Your Amazon secret access key. |
| AWS Access Key ID | Your Amazon S3 bucket access key ID. |
| S3 Bucket Name | The name of your Amazon S3 bucket. Required when using the legacy version of this connector. |

#### See Also

- [Amazon Redshift Connector Known Issues and Knowledge Articles](https://sfdc.co/amzredshiftconnsearch)
- [Add and Remove Remote Objects and Fields from Data Sync](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_replicate_connection.htm&release=264.0.0&type=5 "Update data sync for connected external data sources to keep up with your changing business by adding objects, removing objects, and managing which fields are synced. Synced data is stored in CRM Analytics as objects that can be used in recipes.")
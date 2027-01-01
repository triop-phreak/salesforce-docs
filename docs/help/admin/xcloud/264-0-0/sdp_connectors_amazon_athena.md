---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eae88335d4f8ba23d3d92df18eb4b8a6c3719d270fcd80290ef89327d0588595
title: Amazon Athena Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_amazon_athena.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_amazon_athena.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d6388c6815283c6cc13e1e38418831585348bca4d9f2c67e26ce6c46c459bef
description: Sync Amazon Athena to Salesforce Data Pipelines by creating a remote connection.
products:
  - Cross Cloud
release: "264"
---
# Amazon Athena Connection

Sync Amazon Athena to Salesforce Data Pipelines by creating a remote connection.

## Create the Connection

1. On the Data Manager Connections tab, click **New Connection**.
2. Click the name of the connector, and click **Next**.
3. Enter the connector settings.
4. To validate your settings and attempt to connect to the source, click **Save & Test**. If the connection fails, Salesforce Data Pipelines shows possible reasons.

## Connection Settings

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11860e72">Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11860e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">Connection Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required. Use a name that lets you easily distinguish between different
              connections.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required. The API name is used in your recipes to reference data extracted through
              this connection. The name can't include spaces. After you create the connection, you
              can’t change the developer name.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required. The description for the connection.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">Authentication Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required. The authentication type. Valid values include <code>Root</code>, for standard authentication,
              and <code>IAM</code>, for AWS Identity Access Management (IAM) authentication.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">AWS Access Key</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required. The access key associated with your AWS root account. You can find it on your AWS
              Management console in the Security Credentials Access Keys section.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">AWS Secret Key</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required. The secret key associated with your AWS root account. You can find it on your AWS
              Management console in the Security Credentials Access Keys section.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">AWS Role ARN</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required for IAM authentication. The ARN of the IAM role. You can find it on the IAM Role Setup in AWS.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">AWS Region</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">
              <p>Required. The region name where your Amazon Athena data is hosted. Valid values are: </p>
              <ul>
                <li>bahrain</li>
                <li>beijing</li>
                <li>capetown</li>
                <li>central</li>
                <li>frankfurt</li>
                <li>govcloudeast</li>
                <li>govcloudwest</li>
                <li>hongkong</li>
                <li>ireland</li>
                <li>jakarta</li>
                <li>london</li>
                <li>milan</li>
                <li>mumbai</li>
                <li>ningxia</li>
                <li>northerncalifornia</li>
                <li>northernvirginia</li>
                <li>ohio</li>
                <li>oregon</li>
                <li>osaka</li>
                <li>paris</li>
                <li>saopaulo</li>
                <li>seoul</li>
                <li>singapore</li>
                <li>stockholm</li>
                <li>sydney</li>
                <li>tokyo</li>
                <li>uae</li>
                <li>zurich</li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">Database</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required. The name of the Amazon Athena database.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">S3 Staging Directory</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required. The folder in S3 where you want to store the results of queries.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">Datasource</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required. Then name of the Amazon Athena data source to connect to.</td>

          </tr>
          <tr class="">
            <td data-label="Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e72 ">Workgroup</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11860e75 ">Required for IAM authentication. The name of the Amazon workgroup connected to the IAM role.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note For Root authentication, the connector uses `AwsRootKeys` for the AuthSchema value, so make sure to use the AWS root key values.

For granular access to AWS data, use IAM authentication, setting up IAM users and roles in AWS. For more information on AWS IAM, see [Getting Started with IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/getting-started.html) on AWS.

For more information, see [CData JDBC Driver for Amazon Athena](https://cdn.cdata.com/help/FKJ/jdbc/default.htm) and [AWS security credentials](https://docs.aws.amazon.com/IAM/latest/UserGuide/security-creds.html).

## Connection Considerations

When working with the Amazon Athena connector, keep these behaviors in mind.

- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- This connector can sync up to 10 million rows or up to 5 GB per job, whichever limit it reaches first.
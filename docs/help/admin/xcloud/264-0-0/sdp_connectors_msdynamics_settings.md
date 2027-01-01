---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9eea6c60a89276c6dc0dd164172d3156498361547fad0367a20e204d5e01de5e
title: Microsoft Dynamics 365 Sales Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_msdynamics_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_msdynamics_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e8848850db5bb8b7b142b440cbef9aefb3c11ee0947c9db0a74278e391c56c2
description: Create a remote connection using the Microsoft Dynamics 365 Sales connector to sync sales data from your Microsoft Dynamics 365 account to Salesforce Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# Microsoft Dynamics 365 Sales Connection

Create a remote connection using the Microsoft Dynamics 365 Sales connector to sync sales data from your Microsoft Dynamics 365 account to Salesforce Data Pipelines.

## Create the Connection

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_important.png)

Important This connector syncs data from cloud-based systems. You can’t use it to sync data from an on-premises system.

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32901e78">Connection Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32901e81">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e78 ">Connection Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e81 ">Identifies the connections. Use a convention that lets you easily distinguish
              between different connections.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e78 ">Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e81 ">API name for the connection. This name can’t include spaces. The API name is
              used in your recipes to reference data extracted through this connection. You can’t
              change the developer name after you create the connection.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e78 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e81 ">Description of the connection for internal use.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e78 ">Organization URL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e81 ">
              <p>URL of your Microsoft Dynamics 365 organization.</p>
              <p>Enter a URL in the format:
                <kbd>https://&lt;OrgName&gt;.crm.dynamics.com</kbd>
              </p>
              <div>
                <p>For
                  example:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>https://abc123.crm.dynamics.com</code></pre>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e78 ">Azure Tenant</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e81 ">
              <p>The Microsoft Online tenant being used to access data, for example
                <kbd>contoso.onmicrosoft.com</kbd>. Alternatively, specify the tenant
                Id. This value is the directory Id found in your Azure portal’s Azure Active
                Directory in the Properties section.
              </p>
              <div>
                <p>For
                  example:</p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>x0xxx10-xx01-01x0-xx11-x0x10x0110</code></pre>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e78 ">OAuth Client ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e81 ">The client Id assigned when you register your application with an OAuth
              authorization server. After registering with an OAuth application, you will receive
              this value described as the OAuthClientId or consumer key.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e78 ">OAuth Client Secret</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d32901e81 ">The client secret assigned when you register your application with an OAuth
              authorization server. After registering with an OAuth application, you will receive
              this value described as the OAuthClientSecret, client secret, or consumer
              secret.</td>

          </tr>
        </tbody>
      </table>

## Microsoft Dynamics 365 Sales Connector Considerations

Keep these behaviors in mind when working with the Microsoft Dynamics 365 Sales connector.

- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- The connector can sync up to 100,000 rows or 500 MB per object, whichever limit is reached first.
- The security settings of the user that you use to connect determine the data available for sync.
- This connector is tested for connecting with and syncing data from Microsoft Dynamics 365 Sales. Other Microsoft Dynamics 365 products are not supported.
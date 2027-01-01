---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5f53bdaf1849faf17679c448228a4105056f4aa3fa758da42b0b4fb520c295b
title: NetSuite Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_netsuite.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_netsuite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 629e421ad019316c5f92f972ac11ff8c976293dc710c3706233cab91bb79ae9e
description: Create a remote connection using the NetSuite connector to sync data from NetSuite to Salesforce Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# NetSuite Connection

Create a remote connection using the NetSuite connector to sync data from NetSuite to Salesforce Data Pipelines.

## Create the Connection

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_important.png)

Important This connector syncs data from cloud-based systems. You can’t use it to sync data from an on-premises system.

1. On the Data Manager Connections tab, click **New Connection**.
2. Click the name of the connector, and click **Next**.
3. Enter the connector settings.
4. To validate your settings and attempt to connect to the source, click **Save & Test**. If the connection fails, Salesforce Data Pipelines shows possible reasons.

NetSuite connections use token-based authentication to access NetSuite. To create access tokens, first create an integration in the NetSuite account and enable token-based authentication for it. You can then create access tokens for this integration.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33513e81">Connection Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d33513e84">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e81 ">Connection Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e84 ">Identifies the connections. Use a convention that lets you easily distinguish
              between different connections.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e81 ">Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e84 ">API name for the connection. This name can’t include spaces. The API name is
              used in your recipes to reference data extracted through this connection. You can’t
              change the developer name after you create the connection.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e81 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e84 ">Description</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e81 ">Consumer Secret</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e84 ">Client password associated with the NetSuite account. Generated when you create
              an integration and enable token-based authentication in NetSuite.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e81 ">Consumer Key</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e84 ">Client key associated with the NetSuite account. Generated when you create an
              integration and enable token-based authentication in NetSuite.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e81 ">Account ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e84 ">NetSuite account ID. Find this ID in Web Service Preferences in your NetSuite
              account.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e81 ">Rest Domain</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e84 ">
              <p>Rest domain name. Enter a URL in the format: <kbd>https://&lt;Rest Domain
                  Name&gt;.netsuite.com</kbd></p>
              <p>The rest domain name value depends on your
                environment or account. Valid options are:</p>
              <ul>
                <li><kbd>rest.na1.beta</kbd> for a beta environment</li>
                <li><kbd>rest.sandbox</kbd> for a sandbox account</li>
                <li><kbd>rest</kbd> or <kbd>rest.na1</kbd> for a
                  production account</li>
              </ul>
              <div>
                <p>For example:
                </p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>https://rest.netsuite.com</code></pre>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e81 ">Token ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e84 ">Token ID for the access token generated in NetSuite.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e81 ">Token Secret</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d33513e84 ">Token secret for the access token generated in NetSuite.</td>

          </tr>
        </tbody>
      </table>

## Connector Considerations

When working with the Netsuite connector, keeps these behaviors in mind.

- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- The connector can sync up to 100,000 rows or 500 MB per object, whichever limit is reached first.
- Use English alphanumeric characters A-Z, a-z, and 1-9, in object names. Other characters, including multibyte characters, are replaced with an underscore.
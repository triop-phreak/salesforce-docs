---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a5ca9af8a7613ff54222172ff0556d7a85a713899783faf387468cef37fd65d
title: NetSuite Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_connectors_netsuite.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_netsuite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19da98a7170171f8b8fcf851513510d121f020ed64e7e105bddc1c425f366cc1
description: Create a remote connection using the NetSuite connector to sync data from NetSuite to CRM Analytics.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# NetSuite Connection

Create a remote connection using the NetSuite connector to sync data from NetSuite to CRM Analytics.

## Create the Connection

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important This connector syncs data from cloud-based systems. You can’t use it to sync data from an on-premises system.

1. On the Data Manager Connections tab, click **New Connection**.
2. Click the name of the connector, and click **Next**.
3. Enter the connector settings.
4. To validate your settings and attempt to connect to the source, click **Save & Test**. If the connection fails, CRM Analytics shows possible reasons.

NetSuite connections use token-based authentication to access NetSuite. To create access tokens, first create an integration in the NetSuite account and enable token-based authentication for it. You can then create access tokens for this integration.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79366e79">Connection Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d79366e82">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e79 ">Connection Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e82 ">Identifies the connections. Use a convention that lets you easily distinguish
              between different connections.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e79 ">Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e82 ">API name for the connection. This name can’t include spaces. The API name is
              used in your recipes to reference data extracted through this connection. You can’t
              change the developer name after you create the connection.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e79 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e82 ">Description</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e79 ">Consumer Secret</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e82 ">Client password associated with the NetSuite account. Generated when you create
              an integration and enable token-based authentication in NetSuite.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e79 ">Consumer Key</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e82 ">Client key associated with the NetSuite account. Generated when you create an
              integration and enable token-based authentication in NetSuite.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e79 ">Account ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e82 ">NetSuite account ID. Find this ID in Web Service Preferences in your NetSuite
              account.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e79 ">Rest Domain</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e82 ">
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
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e79 ">Token ID</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e82 ">Token ID for the access token generated in NetSuite.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e79 ">Token Secret</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d79366e82 ">Token secret for the access token generated in NetSuite.</td>

          </tr>
        </tbody>
      </table>

## Connector Considerations

When working with the Netsuite connector, keeps these behaviors in mind.

- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- The connector can sync up to 100,000 rows or 500 MB per object, whichever limit is reached first.
- Use English alphanumeric characters A-Z, a-z, and 1-9, in object names. Other characters, including multibyte characters, are replaced with an underscore.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important When using the legacy connector version, before you connect to a NetSuite account, you must install the NetSuite V2 bundle in the account.

- Log in to NetSuite using a Full Access account.
- Go to **Customization** | **SuiteBundler** | **Search and Install Bundles**.
- In the **KEYWORDS** field, enter Netsuite\_V2\_Bundle and click **Search**.
- Click the **Netsuite\_V2\_Bundle** link.
- Click **Install** and complete the installation.

#### See Also

- [Netsuite Connector Known Issues and Knowledge Articles](https://sfdc.co/nsconnsearch)
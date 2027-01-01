---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 778e1f7b1568687ab894160eece9aaeb3ed459e08e96256a946c10a66d425ae9
title: Oracle Eloqua Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_oracle_eloqua.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_oracle_eloqua.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8620155b9d996be906db9f3bf202435671587eed4c4db14310e09d578451b8f2
description: Create a remote connection using the Oracle Eloqua connector to sync data from Oracle Eloqua to Salesforce Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# Oracle Eloqua Connection

Create a remote connection using the Oracle Eloqua connector to sync data from Oracle Eloqua to Salesforce Data Pipelines.

## Create the Connection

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
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11326e74">Connection Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11326e77">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e74 ">Connection Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e77 ">Identifies the connections. Use a convention that lets you easily distinguish
              between different connections.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e74 ">Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e77 ">API name for the connection. This name can’t include spaces. The API name is
              used in your recipes to reference data extracted through this connection. You can’t
              change the developer name after you create the connection.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e74 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e77 ">Description of the connection for internal use.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e74 ">Base URL</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e77 ">
              <p>URL to connect to the Eloqua application. Enter in the format
                <kbd>https://&lt;Base Name&gt;.eloqua.com</kbd>
              </p>
              <div>
                <p>The data center that hosts your Eloqua account determines the base URL. For help
                  with finding your account’s base URL, see <span class="doc_external_link"><a href="https://docs.oracle.com/en/cloud/saas/marketing/eloqua-develop/Developers/GettingStarted/Tutorials/determining-base-URLs.htm" target="_blank">Determining base
                      URLs</a></span> in the Oracle Eloqua Developer Help Center. For example:
                </p>
                <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>https://secure.s04.eloqua.com</code></pre>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e74 ">Username</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e77 ">User name for the Eloqua account.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e74 ">Time Zone Offset</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e77 ">
              <p>Time zone in the Eloqua system settings relative to GMT.</p>
              <p style="margin-bottom:0;">For example, if the
                Eloqua system time zone is GMT-06:00, enter
                <kbd>-06:00</kbd>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e74 ">Domain Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e77 ">Company name for the Eloqua account, used at Eloqua sign-in.</td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e74 ">Password</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d11326e77 ">Password for the Eloqua account.</td>

          </tr>
        </tbody>
      </table>

## Oracle Eloqua Connector Considerations

Keep these behaviors in mind when working with the Oracle Eloqua connector.

- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- The connector can sync up to 10 million rows or 5 GB per object, whichever limit is reached first.
- Object names must not contain special characters, such as spaces.
- You can select up to 250 fields for each connected object.
- You can export up to 5 million activity records from Oracle Eloqua. For more information, see the [Oracle Eloqua export limits](https://docs.oracle.com/cloud/latest/marketingcs_gs/OMCAB/Developers/BulkAPI/Reference/bulk-limits.htm).
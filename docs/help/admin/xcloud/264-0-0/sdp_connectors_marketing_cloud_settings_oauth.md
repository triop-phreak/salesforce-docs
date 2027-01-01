---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 850c190d368472728b58851c699e36b7a4ec4bfc30eb2f887239d5994d6240e4
title: Salesforce Marketing OAuth 2.0 Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_connectors_marketing_cloud_settings_oauth.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_connectors_marketing_cloud_settings_oauth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 930d4fde8c2c8beccfe4ea1dd5d48c52d0ec05ead37f5f212b013388e7be97e1
description: Create a remote connection using the Salesforce Marketing OAuth 2.0 connector to sync data from Marketing Cloud Engagement to Salesforce Data Pipelines.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Marketing OAuth 2.0 Connection

Create a remote connection using the Salesforce Marketing OAuth 2.0 connector to sync data from Marketing Cloud Engagement to Salesforce Data Pipelines.

## Create the Connection

1. On the Data Manager Connections tab, click **New Connection**.
2. Click the name of the connector, and click **Next**.
3. Enter the connector settings.
4. To validate your settings and attempt to connect to the source, click **Save & Test**. If the connection fails, Salesforce Data Pipelines shows possible reasons.

Marketing Cloud Engagement packages using a tenant-specific endpoint and OAuth 2.0 authentication are required for this connector. Package permissions must be at least:

- Read for “List and Subscribers”
- Read and write for “Data Extensions”
- Read and write for “Marketing Cloud Connect”
- Read for “Accounts”
- Read for “Users”

The security settings of the user that you use to connect determine the objects and fields available for sync.

All settings require a value, unless otherwise indicated.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22994e73">Connection Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22994e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e73 ">Connection Name</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e75 ">Identifies the connections. Use a convention that lets you easily distinguish
              between different connections.</td>
          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e73 ">Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e75 ">The API name for the connection. This name can’t include spaces. The API name is used in your
              recipes to reference data extracted through this connection. You can’t change the
              developer name after you create the connection.</td>
          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e73 ">Description</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e75 ">The description of the connection for internal use.</td>
          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e73 ">API Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e75 ">The API to use. The options are <code>SOAP</code> for SOAP API or
              <code>REST</code> (default).
            </td>

          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e73 ">ClientSecret</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e75 ">The client secret of Marketing Cloud Engagement required to generate a valid
              access token.</td>
          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e73 ">ClientId</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e75 ">The client ID of Marketing Cloud Engagement required to generate a valid access
              token.</td>
          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e73 ">Salesforce Marketing Cloud Url</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e75 ">
              <p>The URL used to connect to the Marketing Cloud Engagement WSDL. To build the URL replace the
                “<strong><u>mcxxx</u></strong>” in the default
                <em>https://mcxxx.soap.marketingcloudapis.com/etframework.wsdl</em> with your base
                URL. To retrieve the base URL:
              </p>
              <ol>
                <li>Log into Marketing Cloud Engagement</li>

                <li>Open Setup</li>

                <li>Click <strong class="uicontrol">Platform Tools</strong></li>

                <li>Click <strong class="uicontrol">Apps</strong></li>

                <li>Click <strong class="uicontrol">Installed Packages</strong></li>

                <li>Select your target package from the list to open its details. Copy the SOAP
                  Base URI from the details. Use this value for either REST or SOAP API
                  calls.</li>

              </ol>
              <p style="margin-bottom:0;">For example, if your base URL is <strong>mc7f4m1tsgmxz8862chq5qar2k4q</strong>, your
                Salesforce Marketing Cloud Url value is
                https://mc7f4m1tsgmxz8862chq5qar2k4q.soap.marketingcloudapis.com/etframework.wsdl</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e73 ">UTC Offset</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e75 ">Optional setting. Used to read data from Marketing Cloud Engagement in a UTC
              offset time zone.</td>
          </tr>
          <tr class="">
            <td data-label="Connection Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e73 ">Display Child Data Extensions</td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d22994e75 ">Optional setting. Displays top-level and child business unit MID information in
              the MID object using the format Parentname_childnameID. The current business unit’s
              Data Extensions are displayed with and without a suffix, with identical data for
              both.</td>
          </tr>
        </tbody>
      </table>

## Filter Data Synced to Salesforce Data Pipelines

Exclude unnecessary or sensitive data from syncing to Salesforce Data Pipelines with data sync filters. Filters run on the source object and speed up data sync by pulling only the data you need into Salesforce Data Pipelines.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)

Note If you might use excluded data in the future, use a recipe filter to limit the data written to a dataset instead of a data sync filter.

1. From Data Manager, click the **Connections** tab.
2. Select the connection associated with the object to filter.
3. Click the name of the object to filter.
4. Click **Data Sync Filter**.
5. Enter the filter.
6. Click **Save**.

For the Marketing Cloud Engagement OAuth 2.0 Connector, enter a filter in SQL syntax equivalent to the [Filterpart help](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/filterpart.html). Filters can include boolean statements (AND, OR), numerical comparisons (>, >=, <, <=), equality (=, !=), and LIKE operators. Filtering is only supported for SOAP objects.

For a simple example, return entries where the **Name** field is **Marc** with the filter `Name="Marc"`. Use this type of simple filter for optimal performance and query response. For more complex situations, combine two filter parts with an AND or an OR logical operator, for example `(Name="Marc") AND (Age=57)`. You can also nest filters in parentheses, for example `(Name="Marc") AND ((Age=57) OR (Age=37))`.

To filter with dates, store date data in a [Supported format](https://help.salesforce.com/s/articleView?id=sf.mc_es_data_extension_data_types.htm&language=en_US). For example, `column_date > '2010-12-31T22:00:00.000Z'`

## Salesforce Marketing Cloud Engagement OAuth 2.0 Connector Considerations

Keep these behaviors in mind when working with the Salesforce Marketing Cloud Engagement connector.

- Connected object names must start with a letter and contain only letters, digits, or underscores. Object names can’t end with an underscore.
- Only field names with combinations of alphanumeric, dot, underscore, or dash characters are supported. If a connector includes field names that contain other characters, such as spaces or brackets, the sync fails.
- The connector can sync up to 20 million rows or 10 GB per object, whichever limit is reached first.
- Standard Marketing Cloud Engagement and custom objects are supported, but may be not be available due to your package access or permissions configuration.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-salesforce_data_pipelines-264-0-0-production-enus/36f5fa15-893a-4464-8e09-55da0c9a9249/images/icon_note.png)
    
    Note The JourneyActivities object is not available.
- Don’t overwrite Data Extensions during data sync. Marketing Cloud Engagement SOAP API can return incomplete data from a Data Extension read operation if that Data Extension is being concurrently overwritten.
- This connector can't read hexadecimal character data (such as 0x1B) stored in Marketing Cloud Engagement and will generate an HTTP 302 error. To bring in the column, remove all hexadecimal values.
- When viewing Marketing Cloud Engagement Data Extensions, names have the text “Ungrouped\_\_”, with a double underscore, added to the beginning. For example, data extension `MC_East` will appear as `Ungrouped__MC_East`.
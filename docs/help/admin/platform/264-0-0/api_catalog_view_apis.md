---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a79ca5f921bd8606fa493d57bb25de7b37e12c918f21811cc92902aecaf672a4
title: View APIs in API Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_view_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_view_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3962e426909bb64616b36fb31618d572801b8da74623c1a87c0dbefb8092c43c
description: After you bring APIs into your API catalog, view and search the list views. Use your catalog as a central place to find APIs and actions to use in Salesforce.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View APIs in API Catalog

After you bring APIs into your API catalog, view and search the list views. Use your catalog as a central place to find APIs and actions to use in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174325e70">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174325e70 ">To access API Catalog:</td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174325e70 ">
                <p>Available to Salesforce admins by default.</p>
                <p style="margin-bottom:0;">For other users, View Setup</p>
              </td>
            </tr>
          </tbody>
        </table>

You can view APIs from these sources in API Catalog:

- Apex REST
- Apex AuraEnabled
- Connect REST
- Heroku
- External Services
- MuleSoft
- Named Query API (Beta)

1. In Salesforce, from Setup, in the Quick Find box, enter API Catalog, and then select **API Catalog**.
2. Click the Refresh icon to make sure that you’re viewing the latest information.
3. Select a list view.

## View MuleSoft API Specifications by Version

After you select a MuleSoft API from the list of synced APIs, select the specific version of the API specification that you want to view.

API Catalog shows the latest available synced version of the MuleSoft API specification by default.

In a selected MuleSoft API in API Catalog, select a version.

The API details page shows information about the selected version.

#### See Also

- [_Agentforce Developer Guide_: Build Custom Agent Actions using Apex REST](https://developer.salesforce.com/docs/einstein/genai/guide/agent-apex.html)
- [_Agentforce Developer Guide_: Build Custom Agent Actions from Apex Controller Methods](https://developer.salesforce.com/docs/einstein/genai/guide/agent-auraenabled.html)
- [_Developer Documentation_: Create Actions from Named Query API](https://developer.salesforce.com/docs/einstein/genai/guide/agent-namedquery.html)
- [_Heroku Documentation_: Heroku AppLink](https://devcenter.heroku.com/articles/heroku-applink)
- [Manage External Services](https://help.salesforce.com/s/articleView?id=platform.external_services_view_edit.htm&language=en_US)
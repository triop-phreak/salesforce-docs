---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecc4d1fdd0ebf222abc2b3de2b96352ab0a66228f2325d55c40981ee3ee778da
title: Remove APIs from API Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/api_catalog_remove_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.api_catalog_remove_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d7257bf83d3e68e5c37799329bc0d24006c41f59a898186750f9aa213830277
description: You can remove entire APIs from API Catalog for all supported sources. You can also remove specific MuleSoft API versions. Keep your catalog current to use the latest APIs, including their associated actions.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Remove APIs from API Catalog

You can remove entire APIs from API Catalog for all supported sources. You can also remove specific MuleSoft API versions. Keep your catalog current to use the latest APIs, including their associated actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d132501e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132501e68 ">To access API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132501e68 ">
              <p>Available to Salesforce admins by default.</p>
              <p style="margin-bottom:0;">For other users, View Setup</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d132501e68 ">To remove APIs from API Catalog:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d132501e68 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. To make sure that an API or API version is eligible to remove, follow these steps.
    1. Remove its actions that are part of Salesforce automations.
    2. Deactivate its actions in API Catalog.
2. Before you remove a MuleSoft API from API Catalog, remove the tags in Anypoint Exchange that make the APIs eligible to sync. The tags are typically sf-api-catalog and sf-api-topic. If you don’t remove the tags, API Catalog adds the APIs or versions again in the next sync.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note If you delete synced APIs from Anypoint Platform, they remain in API Catalog. Remove them from API Catalog separately.
3. From Setup, in the Quick Find box, enter API Catalog, and then select **API Catalog**.
4. To remove an entire API, in the API list, for the API to remove, select the **Remove API** action.
    
    Removing an External Services API removes the API from API Catalog and from the External Services page.
5. To remove a MuleSoft API version, complete these steps.
    1. In the API list, select the API to remove.
    2. Select the version of the API.
    3. In the API version details page, click **Remove API**.
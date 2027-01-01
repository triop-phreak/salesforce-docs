---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: defb3b25b6daab2a165e5fe14d38b99221968039c432de23c224a8231346c50e
title: Enable CRM Analytics for Experience Cloud Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_communities_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_communities_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92374e080babb9e8cba7e1bbbb54e13b2fc812bb3f9a043cf262d4b6fa62bbf0
description: Securely share CRM Analytics apps with an Experience Cloud site partner and customer users.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Enable CRM Analytics for Experience Cloud Sites

Securely share CRM Analytics apps with an Experience Cloud site partner and customer users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75572e51">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75572e51 ">To modify settings:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75572e51 ">Manage CRM Analytics</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75572e51 ">To view CRM Analytics dashboards and lenses:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75572e51 ">View CRM Analytics on Experience Cloud pages</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Only users with a Customer Community Plus, Partner Community, or Lightning External Apps Plus license can use this feature. This feature is supported in sites but not in portals.

To enable CRM Analytics for sharing in Experience Cloud sites, complete these steps.

1. From Setup, enter Analytics in the Quick Find box, then select **Settings**. Select Share Analytics with Communities.
2. In Setup, assign your community members the CRM Analytics for Communities permission set license.
3. In Setup, create a permission set that includes the View CRM Analytics on Experience Cloud pages permission and assign it to your community members.
4. Continue setting up CRM Analytics for Communities with Step 2 in [Share CRM Analytics in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=analytics.bi_app_communities.htm&type=5&language=en_US) .
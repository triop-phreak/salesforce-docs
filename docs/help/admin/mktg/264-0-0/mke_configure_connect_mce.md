---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cab63fc174b3341b2a8165946701f73638f07a39d17187e524c36ce8e4485713
title: Connect Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_configure_connect_mce.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_configure_connect_mce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82e70e54f06c3736d7d7b0955744e09e0d09176e6e9330e11548a380408ccf15
description: Start the setup process by identifying the Marketing Cloud Engagement account to connect to Marketing Cloud Next.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Connect Marketing Cloud Engagement

Start the setup process by identifying the Marketing Cloud Engagement account to connect to Marketing Cloud Next.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14683e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14683e69 ">To configure <span>Marketing Cloud Next</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14683e69 ">
              <p>A Salesforce account with the System Administrator profile and these permission
                sets:</p>
              <ul>
                <li>Marketing Cloud Admin</li>

                <li><span>Data Cloud Architect</span></li>

                <li>Tableau Next Included App Business User</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_important.png)

Important If your org already has Identity Resolution (IDR) configured, confirm that all mappings are complete before you continue. Incomplete mappings can trigger an IDR run that consumes a large number of credits.

Before you begin, [turn on Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).

1. Log in to Salesforce.
2. In Salesforce Setup, go to **Marketing Cloud** | **Assisted Setup** | **Marketing Cloud Engagement** | **Connect Data**.
3. In the Connect Marketing Cloud Engagement setup section, click **Go to Data Cloud Setup**.
    
    You can also access this page directly in Salesforce Setup by going to **Data Cloud** | **Salesforce Integrations** | **Marketing** | **Marketing Cloud Engagement**.
4. On the Marketing Cloud Connections page, click **New**.
5. In the Enter Credentials section, click **Manage**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)
    
    Note
    
    If you used Data 360 with Marketing Cloud Engagement data before November 11, 2025, repeat the process of entering your Marketing Cloud Engagement credentials.
6. The login page for Marketing Cloud Engagement appears in a new tab or window. Log in with the credentials of an admin with the Marketing Cloud Administrator and Administrator roles. The admin account must also be an API User.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note If you see an internal error message after you connect to Marketing Cloud Engagement, clear your browser cache and cookies, and then reload the page. See _Knowledge Article_: [Error "Unable to complete setup due to internal error"](https://help.salesforce.com/s/articleView?id=000389570&type=1&language=en_US).

After you connect your Marketing Cloud Engagement account, [configure Marketing Performance](https://help.salesforce.com/s/articleView?id=mktg.mke_configure_marketing_performance.htm&release=264.0.0&type=5 "Configure the Marketing Performance dashboards to give your marketing team deep insights into the performance of their campaigns.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_marketing_cloud_overview-264-0-0-production-enus/1e186ccb-0f5e-4734-95f2-d3581857a2d5/images/icon_note.png)

Note You can connect more than one Marketing Cloud Next account to a Marketing Cloud Engagement account. If you do, links that connect pages in Marketing Cloud Engagement to pages in Marketing Cloud Next are based on the first Marketing Cloud Next account that you connected. You can’t change the order of connected accounts.
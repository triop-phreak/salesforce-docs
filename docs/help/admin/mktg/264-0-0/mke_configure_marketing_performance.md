---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e26ecfa219af5213b381876949853e3f594fbb8dc383f652e12b298ed2a767b
title: Set Up Marketing Performance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mke_configure_marketing_performance.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mke_configure_marketing_performance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6ca71c07f8fa99d0a65aad036a2854cde4f3f01500361bd988e6d888e167fec
description: Configure the Marketing Performance dashboards to give your marketing team deep insights into the performance of their campaigns.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Set Up Marketing Performance

Configure the Marketing Performance dashboards to give your marketing team deep insights into the performance of their campaigns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement <strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34945e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34945e63 ">To configure <span>Marketing Cloud Next</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34945e63 ">
              <p>A Salesforce account with the System Administrator profile and these permission sets:</p>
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

Before you set up Marketing Performance, [connect Marketing Cloud Next to Marketing Cloud Engagement](https://help.salesforce.com/s/articleView?id=mktg.mke_configure_connect_mce.htm&release=264.0.0&type=5 "Start the setup process by identifying the Marketing Cloud Engagement account to connect to Marketing Cloud Next.").

## Select the Data to Import

After you connect your accounts and enter your credentials, specify which data to import from Marketing Cloud Engagement into Marketing Cloud Next.

1. In Setup, go to **Data Cloud** | **Salesforce Integrations** | **Marketing** | **Marketing Cloud Engagement**.
2. Next to your connection to Marketing Cloud Engagement, on the actions menu, select **Edit**.
3. Under Data Source Setup, next to Setup bundles to import into Data Cloud, click **Manage**.
4. On the Setup Bundles window, select all the channels that you want to import data from, and then click **Start**.
5. Next to Select the business units to import data from, select **Manage**.
6. From the list of available business units, select the business units that you want to import data from. Click the right arrow button to add them to the list of selected business units.
7. Save your changes.

## Install Data Kits

Data kits are prepackaged collections of Data 360 objects, such as data model objects (DMOs), calculated insights, and identity resolution rules. Data kits are a reusable way to format external data—in this case, data from Marketing Cloud Engagement—to work with Data 360. To use the reporting tools in Marketing Cloud Engagement+, you must first install the Engagement data kits.

1. In Setup, go to **Marketing Cloud** | **Assisted Setup** | **Basic Settings**.
2. In the Install the Marketing Data Kits section, click **Install**.
    
    The installation takes about 30 minutes to complete.

## Install Marketing Performance

Marketing Performance is a suite of reports that gives you real-time insights into your sending and engagement metrics. You can filter the reports to deep-dive by date, channel, business unit, and other metrics.

1. On the App Launcher, search for data, and then select **Data Cloud**.
2. On the Data Streams tab, click **New**.
3. Under Connected Sources, select **Marketing Cloud**.
4. Click **Next**.
5. Configure the Email Studio data bundle.
    1. For **Connection**, select the Email item.
    2. Click **Next**.
    3. Click **Next**.
    4. Click **Next**.
    5. Click **Deploy**.
6. Repeat this process to create bundles for the other channels that you use, such as SMS or WhatsApp.
7. In Setup, go to **Marketing Cloud** | **Marketing Features** | **Marketing Performance**.
8. In the Install Marketing Performance section, click **Install**.
    
    The Marketing Performance app begins to install. This process takes around 5 minutes to complete.
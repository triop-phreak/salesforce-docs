---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6f62164a896fea64de81312d491d2e99e18bf2d92d3c7e91c3e99e8263fdaf4
title: Set Up Manufacturing Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_setup_manufacturing_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_setup_manufacturing_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 754152a0dbadd5cde8c1ff890ac4d2a7ae2c83cafed150786991d6da4c7bc02b
description: Follow these steps to deploy the pre-built analytics assets using the Salesforce Go interface.
products:
  - Manufacturing
release: "264"
---
# Set Up Manufacturing Insights

Follow these steps to deploy the pre-built analytics assets using the Salesforce Go interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
                with Manufacturing and Data 360 enabled</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, select Salesforce Go from the gear menu.
2. SelectTableau Next Apps for Manufacturing and click **Get Started**.
3. Turn on the feature.
4. Follow the steps to manage user access, set up the data cloud, and deploy the datakits.
5. Select Install Manufacturing Insights Dashboards and click **Install**.
    
    Use the App Hub to monitor and manage data refresh schedules to keep metrics up to date.

Once the setup is completed in Salesforce Go, users can access the dashboards directly from within Salesforce.

- From the App Launcher, search and open **Tableau Next**.
- Search Manufacturing Insights to see the relevant dashboards.

To embed Tableau Next dashboards on record pages:

- Open the Lightning App Builder, then drag and drop the Tableau Next component onto the page.
- Map relevant fields in the component properties to ensure the data filters correctly for the active record.
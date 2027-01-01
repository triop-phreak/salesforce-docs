---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7cca00c72dcd8cbb92ddccaacfaf89c39d174b187a1beec300335d33880c77e
title: Set Up Service Revenue Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_tua_setup_service_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_tua_setup_service_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 837040e483cc46a0521e617e8da452848c1fc4799c635bf0f9f0807e5a484dc2
description: Follow these steps to deploy the Service Revenue Analytics dashboard using the Salesforce Go interface.
products:
  - Manufacturing
release: "264"
---
# Set Up Service Revenue Analytics

Follow these steps to deploy the Service Revenue Analytics dashboard using the Salesforce Go interface.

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
5. Select Install Service Revenue Analytics Dashboards and click **Install**.
    
    Use the App Hub to monitor and manage data refresh schedules to keep metrics up to date.

Once the setup is completed in Salesforce Go, users can access the dashboards directly from within Salesforce.

- From the App Launcher, search and open **Tableau Next**.
- Search Service Revenue Analytics to see the relevant dashboards.

To embed Tableau Next dashboards on record pages (e.g., Account, Contract):

- Open the Lightning App Builder, then drag and drop the Tableau Next component onto the page.
- Map relevant fields (e.g., AccountID, ContractID) in the component properties to ensure the data filters correctly for the active record.
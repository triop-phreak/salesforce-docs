---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7114861d884ca58ed7a6bac6c6377a21adc8864dc8ddc2321c0eb3e28e5d2083
title: Set Up Disease Surveillance Analytics for Public Health
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_analytics_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_analytics_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5e5d6aaf706544340179c323a13c0c06ebec8494fa802facc265621fa0372a9
description: Analyze disease spread and public health trends by setting up Disease Surveillance Analytics. Use Data 360 to consolidate public health data across systems. Deploy the required data kits and the Disease Surveillance Analytics app to provide public health officials with a single, comprehensive view of disease trends, critical case metrics, and demographic analysis.
products:
  - Health
release: "264"
---
# Set Up Disease Surveillance Analytics for Public Health

Analyze disease spread and public health trends by setting up Disease Surveillance Analytics. Use Data 360 to consolidate public health data across systems. Deploy the required data kits and the Disease Surveillance Analytics app to provide public health officials with a single, comprehensive view of disease trends, critical case metrics, and demographic analysis.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                and Data 360</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d163776e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163776e68 ">To embed disease surveillance dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163776e68 ">
              <p>Disease Surveillance permission set</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Data Cloud Architect permission
                set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d163776e68 ">To view the dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d163776e68 ">Tableau Next Limited Consumer permission set</td>

          </tr>
        </tbody>
      </table>

Before you set up disease surveillance analytics, turn on:

- [Disease Surveillance](https://help.salesforce.com/s/articleView?id=ind.hc_admin_enable_disease_surveillance.htm&type=5&language=en_US)
- [Industries Licensing, Permitting, and Inspections (LPI)](https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_enable_inspection.htm&type=5&language=en_US)
- [Person Accounts](https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&type=5&language=en_US)

1. From Setup, in the Quick Find box, enter Public Health, and then select **Public Health Analytics Settings**.
2. In the guided setup, check if Data 360 is enabled on your Salesforce org.
    
    1. From Setup, in the Quick Find box, enter Data Cloud Setup, and select Data Cloud Setup Home.
    
    If Data 360 is enabled, you can see details regarding your Data 360 instance on your home org along with your org’s details.
3. To enable data exchange between your org and Data 360, connect Data 360 to your Salesforce org.
    1. From Setup, in the Quick Find box, enter Salesforce CRM, and then select **Salesforce CRM**.
    2. Click **New**.
    3. Select **Connect to a Salesforce org**.
    4. After your org is connected, verify that the connection is visible and active.
4. Assign the Data Cloud Architect permission set to yourself.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
    2. Select your own user name.
    3. In the Permission Set Assignments section, click **Edit Assignments**.
    4. In the Available Permission Sets, select **Data Cloud Architect**, then click **Add**.
    5. Save your changes.
5. To ingest data into Data 360, add these system permissions to the Data Cloud Salesforce Connector permission set:
    1. From Setup, in the Quick Find box, enter Permission, and then select **Permission Sets**.
    2. Select **Data Cloud Salesforce Connector** .
    3. Select **System Permissions**.
    4. Click **Edit**, then select **Gives users access to the LPI features**, **Manage Industries Visit**, and **Disease Surveillance**.
6. To make the necessary data available, structured, and ready for visualization, deploy these data kits in this order:
    
    - HealthCloud Administrative
    - HealthCloud Clinical
    - HealthCloud Provider
    - Disease Surveillance
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you already have the data kits deployed in Salesforce, redeploy them to access the recent changes.
7. In the Install Disease Surveillance Analytics application section, select the data space where you want to install the dashboards, and click **Install**. If the installation fails, use an API tool to delete the app and repeat the setup steps. To retrieve the ID of the app you want to delete, send a `GET` request to `/services/data/{version}/app-framework/apps`. Then, use the ID to send a `DELETE` request to `/services/data/{version}/app-framework/apps/{id}`.

Public health officials can see the Epidemiological Insights and Case Insights tabs in the Disease Surveillance app.

#### See Also

- [_Salesforce Help:_ Disease Surveillance Analytics Dashboards](https://help.salesforce.com/s/articleView?id=ind.hc_use_disease_surveillance_analytics_dashboards.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 910e6facebc55f670cb42717645da0d5ef699d77fed2f2bece669b0be217179c
title: Set Up Marketing Intelligence
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mi_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mi_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5821123260b4db2639015fae120c7934c8b7be2e75cb809232bc7be05867b7ac
description: Set up Marketing Intelligence in Marketing Cloud Next to centralize your marketing data and generate AI-powered insights. Setup includes activating Data 360 and Tableau Next, deploying your semantic model, and installing the app.
products:
  - Marketing
  - Marketing Cloud Intelligence
  - Marketing Cloud Next
release: "264"
---
# Set Up Marketing Intelligence

Set up Marketing Intelligence in Marketing Cloud Next to centralize your marketing data and generate AI-powered insights. Setup includes activating Data 360 and Tableau Next, deploying your semantic model, and installing the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13418e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13418e75 ">To set up <span>Marketing Intelligence</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13418e75 ">Marketing Intelligence Admin </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mi-264-0-0-production-enus/28f3fece-62bc-417f-baf3-c55ed380fd5c/images/icon_note.png)

Note

For Government Cloud availability, the Google Ads, Google Ads Custom, Meta Ads, and Meta Ads Custom connectors are [FedRAMP High Only](https://help.salesforce.com/s/articleView?id=ind.government_cloud_data_cloud.htm&language=en_US&type=5).

1. From Setup, in the Quick Find box, enter and select Marketing Intelligence.
2. On the Prerequisites tab complete these steps.
    1. Turn on Data 360 to unify and connect your data.
    2. Confirm Data Governance settings and define policies that allow access to all objects for accurate data queries.
    3. Turn on Tableau Next for visual analytics and access pre-built dashboards .
3. On the Installation Requirements tab complete these steps.
    
    1. Set up the Semantic Data Model. Select a data space to deploy your semantic model. Each data space supports one semantic model. To deploy to a different data space, click **\+ Deploy to a New Data Space** and select the target space.
        
        The data space table displays the deployed Marketing Intelligence semantic models.
    2. Turn on Marketing Intelligence to access all features and data-driven insights.
    
    The app installs in the background and can take a few minutes to complete.
4. (Optional) Apply advanced settings.
    1. Go to the Advanced Settings tab.
    2. Select a business type and industry to tailor reports and summaries to industry benchmarks.
    3. Turn on Einstein LLM Gateway to generate campaign performance summaries.
    4. Turn on Creative Assets to download and store assets for use across dashboards and reports.
    5. Set up Segment Intelligence. Select a Salesforce org and then click **Install**. If no organization is connected, see [Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector.htm&type=5&language=en_US).
    6. Turn on **Automate Data Retrieval with Email** to retrieve and process data files sent via email. Enter an email address for error alerts. Select **Advanced Email Security Settings** to increase data protection.
5. Review the beta features.
    1. Go to the Feature Manager tab.
    2. Enable the features that you want to add to Marketing Intelligence.
    3. Accept the beta terms and conditions.
6. From the App Launcher, enter and select **Marketing Intelligence** and start adding data to your app.

- **[Enable Marketing Intelligence Features](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_feature_manager.htm&release=264.0.0&type=5)**  
    You can enable Marketing Intelligence features using the Feature Manager. This screen is visible only when there are one or more features to enable or disable.
- **[Enable Data Governance Permissions for Objects in Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_dc_object_governance.htm&release=264.0.0&type=5)**  
    To use Data 360 Data Governance features for Marketing Intelligence, grant access to objects according to an access policy.
- **[Enable Multicurrency Support for Marketing Intelligence](https://help.salesforce.com/s/articleView?id=mktg.mc_mi_multicurrency.htm&release=264.0.0&type=5)**  
    Configure the currency settings in Salesforce so that dashboards display data accurately in Marketing Intelligence. If a dashboard uses a currency without a defined conversion rate, the system can't aggregate data, which causes errors. For orgs working with multiple currencies, first enable Multiple Currencies within your Company Information settings.
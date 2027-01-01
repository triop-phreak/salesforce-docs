---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 067b9b3ff310e807ad50f35ab23ef247e15fbc7d9f8c7b092bb3eda18fafe4dc
title: Set Up Sales Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/hvs_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.hvs_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc3bed7228de7e349cf72b4ec9aa1b829c3a81fc45d37d750ad18ed2e7b43f38
description: To get started with Sales Engagement, review the setup considerations and features that are available to determine what is best for your business. Then turn on Sales Engagement, begin the configuration, and assign users for access to the Sales Engagement app.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Set Up Sales Engagement

To get started with Sales Engagement, review the setup considerations and features that are available to determine what is best for your business. Then turn on Sales Engagement, begin the configuration, and assign users for access to the Sales Engagement app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <a href="https://www.salesforce.com/sales/engagement-platform/" target="_blank">Sales Engagement</a>, which is included with Sales in <strong>Performance</strong>, <strong>Einstein 1</strong>, and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions. Sales Engagement is also available for an extra cost in Service and Lightning Platform.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83705e83">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83705e83 ">To set up Sales Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83705e83 ">Customize Application AND Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

Set up Sales Engagement in four high-level steps.

1. Turn on Sales Engagement and configure Einstein Activity Capture.
2. Assign relevant permission sets.
3. Configure features that are relevant for your company.
4. Turn on and configure Data 360 in Sales Engagement Settings so that you can store and unify sales email engagement data with marketing email engagement data.
5. Let sales managers and reps know how to start using Sales Engagement.

- **[Considerations for Setting Up Sales Engagement](https://help.salesforce.com/s/articleView?id=sales.hvs_considerations.htm&release=264.0.0&type=5)**  
    Before setting up Sales Engagement, consider these requirements, limitations, and nuances for each feature.
- **[Turn On Sales Engagement Features](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_enable.htm&release=264.0.0&type=5)**  
    Turn on Sales Engagement and configure features in Setup.
- **[Sales Engagement and Inbox Features](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_features_by_edition.htm&release=264.0.0&type=5)**  
    Inbox features are included, but some Einstein Activity Capture features aren’t available in Professional and Enterprise Editions. Users with Professional and Enterprise Editions have access to Einstein Activity Capture Standard.
- **[Turn on Automated Actions](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_automated_actions.htm&release=264.0.0&type=5)**  
    To let your sales team build their own processes to manage cadence targets they own with simple if-this-then-that logic, turn on Automated Actions
- **[Assign Permission Sets for Sales Engagement Users](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_assign.htm&release=264.0.0&type=5)**  
    Assign the permission sets for Sales Engagement. Also assign permission sets for optional features that are new to your Salesforce org, including Sales Dialer. You can also assign the permission set for full access to CRM Analytics dashboards.
- **[Configure Sales Engagement Features](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_configure.htm&release=264.0.0&type=5)**  
    Set up Sales Dialer and Einstein Lead Scoring if they’re new to your org. And make sure that you configure all other relevant features to get the most out of Sales Engagement.
- **[Configure Data 360 Storage for Sales Email Engagement Data](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_configure_data_cloud_storage_engagement_data.htm&release=264.0.0&type=5)**  
    Store sales email engagement data in Data 360 to trigger automated journeys, personalize content, and track consolidated email engagement activity alongside marketing activity history.
- **[Set Up an Optional Sales Prospecting Bot](https://help.salesforce.com/s/articleView?id=sales.hvs_setup_sales_prospecting_bot.htm&release=264.0.0&type=5)**  
    Admins can enable an optional Einstein Bot for Sales Engagement. Build and manage a Sales Prospecting Bot to ease the load on your sales reps. Bots can handle information collection and answer frequently asked questions so sales reps can spend their time on more complex tasks.
- **[Create Macros for the Lightning Sales Console](https://help.salesforce.com/s/articleView?id=sales.einstein_high_velocity_sales_create_macro.htm&release=264.0.0&type=5)**  
    Macros make automating repetitive tasks possible so reps can focus less on busy work and more on selling. We provide an example of a macro that, after the sales rep leaves a voicemail for a lead, logs the call, sends an email to the lead, and creates a follow-up task for the rep. Use this guide when you’re creating your own macro.
- **[Start Using the Sales Engagement App](https://help.salesforce.com/s/articleView?id=sales.hvs_user_setup.htm&release=264.0.0&type=5)**  
    With Sales Engagement set up, your sales managers and reps can start using the app by creating cadences and adding prospects to them.
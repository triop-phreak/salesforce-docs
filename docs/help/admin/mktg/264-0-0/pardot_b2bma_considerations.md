---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9efd07df745ba164d2692226a7c02918423ee4eedcee5af2f8a3c61105ce4303
title: Considerations for B2B Marketing Analytics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_b2bma_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c9e33ae84a061884259fa47d7cc381355c14c46ae780ed9e7a2e56a6cc3f978
description: Keep these considerations in mind while you set up and use B2B Marketing Analytics.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for B2B Marketing Analytics

Keep these considerations in mind while you set up and use B2B Marketing Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Available for an extra cost in legacy Account Engagement <strong>Pro</strong> and <strong>Ultimate</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

## Setting Up B2B Marketing Analytics

- The Multi-Touch Attribution Dashboard, Account-Based Dashboard, Einstein Behavior Scoring dashboard, and Prospect and Activity dataset are optional.
- We don’t recommend using B2B Marketing Analytics in sandbox orgs. To test dashboards, create a private app to configure and explore. Then, share the app with colleagues.
- The necessary permission sets provide Editor access for B2B Marketing Analytics apps to every user. To restrict this ability, you can update the sharing settings. To keep data flowing as expected, make sure that the connector or integration user retains Editor access.
- If you assigned all of your available licenses, the CRM Analytics Platform license can share access with additional sales and marketing users.

## Updating the App Template

- B2B Marketing Analytics is built on a CRM Analytics app template, which is updated a few times per year. An admin can enable the feature, but users must install and upgrade their apps as needed.
- Each time users upgrade to the latest app, they can overwrite the existing app or create one. When users overwrite an app, they lose custom dashboards and settings. Make a note of which dashboards, datasets, and lenses use any standard Account Engagement elements.
- To migrate customizations, move dashboards, datasets, and saved lenses into My Shared App or My Private App. Next, upgrade the app and edit the existing queries to reference the new dataset IDs. Confirm that important assets and customizations are available in the new app.
- Choose whether to keep older versions of apps for reference or delete them. When a new app is available, the previous version is no longer updated or supported.

## Using Multiple Business Units

You can use B2B Marketing Analytics apps with multiple business units, but individual dashboards behave differently.

- Create an app for each business unit that you want to work with by entering the Account Engagement business unit ID when you set up the app. Available data is then limited to that business unit in the Engagement, Pipeline, Marketing Manager, and Einstein Behavior Scoring dashboards.
- Multi-Touch Attribution (MTA) and Account-Based Marketing (ABM) dashboards show all available Account Engagement data, regardless of the app’s associated business unit.
- To filter MTA or ABM dashboards, build a lens from available fields in the datasets.
- Marketing Data Sharing and row-level settings don’t affect the data shown in B2B Marketing Analytics dashboards.
- For best results when filtering a dashboard by date, we recommend that you use the Relative date mode.
    
    ![Date Range selector highlights the Relative tab.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_b2bma_date_filter_type.png)

The Data Sync and Connections setting is recommended for most users because it improves performance in CRM Analytics. When Data Sync is on, you must schedule replication to get the latest data. If you have any CRM Analytics apps besides B2B Marketing Analytics, Data Sync can retain other apps’ filters and show inaccurate data in B2B Marketing Analytics.

## Using B2B Marketing Analytics

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note As of the Summer ’20 release, datasets in legacy B2B Marketing Analytics apps are no longer updated. Legacy apps include any custom apps that you created without selecting the B2B Marketing Analytics app template during setup. For the latest datasets and features, re-create your apps with the B2B Marketing Analytics app template.

- B2B Marketing Analytics uses the currency setting from your Account Engagement business unit. Regardless of locale settings, currency formats in CRM Analytics apps support only decimals for the decimal separator and commas for the grouping separator.
- The Multi-Touch Attribution dashboard includes a filter for campaign influence models. The filter list contains only models that have campaigns and opportunities associated with them. The list can be empty for newer users.
- In orgs with Engagement History enabled, Analytics Studio contains a read-only Engagement History app. Users can work with lenses to explore the dataset: 90 days of engagement data from connected campaigns and synced assets. This app powers the Engagement History Dashboard Lightning component.
- B2B Marketing Analytics isn’t fully supported on Lightning Experience on iPad Safari. Dashboards don’t always appear completely inside Analytics Studio, so we recommend that you open the app from the Analytics tab in Lightning Experience. Alternatively, try the CRM Analytics mobile app for iOS.

## Working with Data

- B2B Marketing Analytics uses Bulk API calls to aggregate data in the datasets. This usage doesn’t count against your Salesforce or Account Engagement API request limits.
- External datasets originate in Account Engagement and can’t be edited in the Data Manager. They’re updated every 24 hours and can’t be synced manually. The external datasets are:
- - Pardot Campaign
    - Pardot Email
    - Pardot Email Template
    - Pardot Form and Form Handler
    - Pardot Landing Page
    - Pardot Opportunity
    - Pardot Prospect
    - Pardot Tags
    - Pardot Visitor
- For other datasets, you can schedule sync to avoid overlap and improve performance.
- If you use B2B Marketing Analytics without embedded Engagement History dashboards enabled, you can sync up to 25 million rows of data.
- For Account Engagement Growth Edition, Engagement History can sync up to 90 days or 50 million rows of data, whichever comes first. For Account Engagement Plus, Advanced, and Premium Editions where B2B Marketing Analytics and the Prospect and Activity dataset are enabled, these features can sync up to 3 years or 35 million rows in total.
- Due to date filters, time zones, and other factors, you can encounter discrepancies between data in Account Engagement and B2B Marketing Analytics data. Find out more in this Knowledge Article: [Data Discrepancies in B2B Marketing Analytics](https://help.salesforce.com/s/articleView?id=000382699&type=1&language=en_US).

#### See Also

- [B2B Marketing Analytics Implementation Guide](https://resources.docs.salesforce.com/latest/latest/en-us/sfdc/pdf/pardot_b2bma_implementation_guide.pdf)
- [Get Started Using CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_use_wave_everywhere.htm&language=en_US)
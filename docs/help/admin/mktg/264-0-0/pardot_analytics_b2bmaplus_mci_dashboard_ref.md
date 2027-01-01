---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 734a01111a33b228a3306b3ce57695842be1b650a4dd93159b9d128342ffb790
title: Marketing Campaign Intelligence Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_analytics_b2bmaplus_mci_dashboard_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_analytics_b2bmaplus_mci_dashboard_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38baf7720fa6e11592fc86e764ddca1bbf3bca4a9757efb320d8262311aa183d
description: The Marketing Campaign Intelligence app includes prebuilt dashboards to meet the needs of everyone on your sales and marketing teams. Each dashboard features several widgets that outline or visualize helpful metrics. Use global filters to focus the data on a time frame, campaigns, or accounts.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Marketing Campaign Intelligence Dashboards

The Marketing Campaign Intelligence app includes prebuilt dashboards to meet the needs of everyone on your sales and marketing teams. Each dashboard features several widgets that outline or visualize helpful metrics. Use global filters to focus the data on a time frame, campaigns, or accounts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Account Engagement <strong>Premium</strong> Edition</span>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Account Engagement <strong>Plus</strong> and <strong>Advanced</strong> Editions</span> with the B2B Marketing Analytics Plus add-on.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

Global filters on the Account-Based Marketing dashboard include Date Range, Salesforce Campaign Name, Account Name. When you filter by Salesforce Campaign Name, connected Account Engagement campaigns are included. By default, the Archived Prospects filter is set to exclude archived prospects.

## Campaign Performance

In addition to the main global filters, the Campaign Performance card includes an Influence Model filter, which adjusts results by campaign influence model type. Opportunities on the Campaign Performance card are associated with a campaign influence record.

The Campaign Performance card includes a total ROI percentage that’s derived from Revenue Share and Actual Cost fields. The graph shows won opportunities’ revenue share, grouped by close month. To reveal these widgets, select this card.

   
| Widget | Type | Formula or Notes | Dataset Origin |
| --- | --- | --- | --- |
| Created Opportunities | Value | Number of opportunities | MCI Campaign Influence |
| Created Opportunities | Sparkline | Number of opportunities by creation date (month) | MCI Campaign Influence |
| Cumulative Campaign Revenue Over Time | Graph | Revenue share compounded month over month using closed date | MCI Campaign Influence |
| Top Campaigns: Revenue & Cost | Graph | Values via RevenueShare and ActualCost fields, grouped by campaign name | MCI Campaign Influence, MCI Campaigns |
| Top Campaigns: ROI | Graph | ROI derived from revenue and cost values | MCI Campaign Influence, MCI Campaigns |
| Campaign Performance By Country | Graph | Total revenue share and expected campaign revenue, grouped by billing country | MCI Campaign Influence |
| Account Engagement | Graph | Number of campaign members per campaign, grouped by account name | MCI Campaign Members |
| Campaign Details | Table | Raw data filtered by won opportunities | MCI Campaign Influence |

## Campaign Engagement

In addition to the main global filters, the Campaign Engagement card includes filters for Business Unit and Archived Prospects. You can also filter this card by the Asset Type and Activity Type.

The Campaign Engagement card includes a total engaged prospects value based on unique prospect IDs. The graph shows how many prospects were created per month. To reveal these widgets, select this card.

   
| Widget | Type | Formula or Notes | Dataset Origin |
| --- | --- | --- | --- |
| Monthly Engagement | Graph | Number of assets accessed and activities performed by month. | B2BMkt Activity And Prospect |
| Asset Engagement by Job Title | Matrix | Number of engagement activities for assets or actions, per job title of the associated prospect | B2BMkt Activity And Prospect |
| Campaigns | Graph | Number of prospects who have engaged with certain asset types | B2BMkt Activity And Prospect |
| Asset Types | Graph | Number of unique prospects who engaged with assets on a Salesforce campaign | B2BMkt Activity And Prospect |
| Countries | Graph | Number unique prospects in the dataset, grouped by billing country | B2BMkt Activity And Prospect |
| Audience Details | Table | Raw data filtered by active prospects | B2BMkt Prospect |
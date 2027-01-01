---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1ef009e0148974d7767066ee28a91ba8e80c9bf4ef66079f1f02644cc7631bf
title: Considerations for Behavior Scoring
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_einstein_behavior_scoring_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_einstein_behavior_scoring_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c5ff83e9f0975c336ce53942062031f91e198bfabcf84268bd96e29c28a3494
description: When you’re using Einstein Behavior Scoring, keep these considerations in mind.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Behavior Scoring

When you’re using Einstein Behavior Scoring, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> Edition</span> with Salesforce <strong>Enterprise</strong>, <strong>Performance</strong>, or <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Setting Up Einstein Behavior Scoring

- Behavior Scoring works best in Salesforce orgs that contain a certain amount of data. We recommend at least 6 months of prospect engagement data and at least 20 prospects linked to opportunities.
- After you enable Einstein Behavior Scoring, it can take up to 24 hours for scores to become available. Prospects that are already connected to an opportunity when you enable the feature are used to train the model and don’t receive scores.
- For orgs using the B2BMA Integration User and the most recent connector, behavior scores are available in Account Engagement by default, and you don’t need to activate any permission sets. However, if you’re using the original connector, assign the CRM User, Sales User, or Service User permission set to the connector user that you selected.

## Using Einstein Behavior Scoring

- To be scored, a prospect must have engagement activity from the past year.
- Einstein scores prospects linked to leads and contacts. Person accounts aren’t supported.
- Prospects applied with an automation action of "Disable CRM Sync" aren't scored.
- After you put a prospect in the recycle bin, Einstein has to scan and completely delete prospect data throughout its infrastructure. For best results, wait at least 24 hours to empty the recycle bin. Otherwise, backup processes that make sure prospect data is deleted can take up to 10 days.
- If you have duplicate prospects, we don’t combine scores. A behavior score is linked to the unique prospect ID.
- A lead or contact that’s connected to multiple prospects in multiple business units can’t be scored. A record that meets this criteria doesn’t show a score in the Behavior Score Lightning component.
- Scores are typically updated every 4 hours. The more data you have, the longer it takes for scores to refresh.

## Einstein Behavior Scoring Dashboard for Admins

- Using the Einstein Behavior Scoring dashboard requires Account Engagement Advanced Edition and the Sales Cloud User, Service Cloud User, or CRM User permission set license. Then, you can turn on Einstein for Account Engagement in Marketing Setup. If you select the Einstein Behavior Scoring dashboard without these settings, your B2B Marketing Analytics app can’t be created.
- Einstein Behavior Scoring and B2B Marketing Analytics support using Data Sync for improved performance with multiple business units. If you previously turned off Data Sync, you can safely turn it back on. However, if you use other CRM Analytics apps that filter synced objects, data availability can be limited in your B2B Marketing Analytics app. Find out how Data Sync works: [Understand What Happens When You Enable Data Sync and Connections](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_understand_enable_replication.htm&language=en_US).
- As with all CRM Analytics templated apps, the B2B Marketing Analytics app—and your Einstein Behavior Scoring dashboard—must be updated when new versions are made available. Any user can upgrade by clicking the **Upgrade now** link in the header of an app.
- The Analytics Integration User must have read access to the Account Engagement Campaign (pi\_campaign\_\_c) field on Lead and Contact objects.

## Einstein Behavior Scoring Dashboard for Users

- When you have less data than the dashboard requires, the Influence by Asset widget is empty. After Einstein scans enough data to evaluate individual assets, the widget shows a bar chart.
- Although Einstein evaluates many factors, only a prospect’s top four influencing factors are shown on the dashboard.
- Sometimes, after you click a factor on a graph, the related prospects table looks empty. This behavior is expected because of how the predictive model identifies each factor. Influential factors don’t have prospects related to them at all times.
- The model is retrained and updated every 10 days, so model factors can change at this time.
- When you edit the Einstein Behavior Scoring data flow, the Fields section shows an error message. This behavior is expected.

#### See Also

- [Einstein Behavior Scoring Dashboard for B2B Marketing Analytics](https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_einstein_behavior_scoring_dashboard.htm&release=264.0.0&type=5 "The Einstein Behavior Scoring dashboard provides a look into how Einstein uses engagement data to create its model. You can learn which engagement activities impact opportunities the most. Select an activity to learn more about which individual assets perform best.")
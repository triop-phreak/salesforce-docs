---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42904cb8920b7603881b112e3fc2ed4b5411e67491e5f33f55c942c1ec124c5f
title: Considerations for Einstein Behavior Scoring Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_b2bma_ebs_dashboard_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_ebs_dashboard_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a301d486f2e95b3d2c45825ac1ae7a63736224f1ede3c25d4684d90ed7c9d6a0
description: Before you set up or use the Einstein Behavior Scoring dashboard, review the considerations.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Considerations for Einstein Behavior Scoring Dashboard

Before you set up or use the Einstein Behavior Scoring dashboard, review the considerations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Advanced</strong> and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr></tbody></table>

## Considerations for Admins

- Using the Einstein Behavior Scoring dashboard requires Account Engagement Advanced Edition and the Sales Cloud User, Service Cloud User, or CRM User permission set license. Then, you can turn on Einstein for Account Engagement in Marketing Setup. If you select the Einstein Behavior Scoring dashboard without these settings, your B2B Marketing Analytics app can’t be created.
- Einstein Behavior Scoring and B2B Marketing Analytics support using Data Sync for improved performance with multiple business units. If you previously turned off Data Sync due to lack of this support, you can safely turn it back on. However, if you use other CRM Analytics apps that filter synced objects, data availability can be limited in your B2B Marketing Analytics app. Find out how Data Sync works: [Understand What Happens When You Enable Data Sync and Connections](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_understand_enable_replication.htm&language=en_US).
- As with all CRM Analytics templated apps, the B2B Marketing Analytics app—and your Einstein Behavior Scoring dashboard—must be updated when new versions are made available. Any user can upgrade by clicking the **Upgrade now** link in the header of an app.
- The Analytics Integration User must have read access to the Account Engagement Campaign (pi\_campaign\_\_c) field on Lead and Contact objects.

## Considerations for Users

- When you have less data than the dashboard requires, the Influence by Asset widget is empty. After Einstein scans enough data to evaluate individual assets, the widget shows a bar chart.
- Although Einstein evaluates many factors, only a prospect’s top four influencing factors are shown on the dashboard.
- Sometimes, after you click a factor on a graph, the related prospects table looks empty. This behavior is expected because of how the predictive model identifies each factor. Influential factors don’t have prospects related to them at all times.
- The model is retrained and updated every 10 days, so model factors can change at this time.
- When you edit the Einstein Behavior Scoring data flow, the Fields section shows an error message. This behavior is expected.
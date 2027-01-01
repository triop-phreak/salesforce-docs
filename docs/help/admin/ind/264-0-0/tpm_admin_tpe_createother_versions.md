---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 509e66cc2c8830b9107c46426bcaf846d290aac074e1a02f37642c807324e964
title: Create Other Versions of Trade Promotion Effectiveness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_tpe_createother_versions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_tpe_createother_versions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 173b7a6a1e893a9fc470000bf3bac65b34a4256d92b7d63d1f0adea44233b4a6
description: Create other versions of Trade Promotion Effectiveness app using Analytics Studio so that your team members can use the version that meets their needs. You can create as many versions as you need.
products:
  - Consumer Goods
release: "264"
---
# Create Other Versions of Trade Promotion Effectiveness

Create other versions of Trade Promotion Effectiveness app using Analytics Studio so that your team members can use the version that meets their needs. You can create as many versions as you need.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Consumer Goods Cloud Trade Promotion Management for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note While you can create as many Trade Promotion Effectiveness versions as you like, recipe and data sync limits apply.

To create other versions of Trade Promotion Effectiveness:

1. In Analytics Studio, click Create.
2. To open the template picker, select App, then Create App from Template.
3. Locate the Trade Promotion Effectiveness tile, select it, and click Continue.
4. Review the app preview page, and click Continue to open the configuration wizard.
5. If you’re offered a choice of basing your app on an existing app or creating one, select Create a brand new app and click Continue.
    
    The app runs a compatibility check against your org to ensure it includes the data to successfully create the app’s datasets, recipes, and dashboards. If it doesn’t, follow the instructions in the error message to add the required data and start the app creation process again.
6. When the org compatibility check succeeds, click Looks good, next.
7. Next, select the datasets. Click **Select Promotion Dataset**, and select a dataset that has details of promotion based on sales, spending, and revenue.
8. Click **Select Promotion Tactic Dataset**, and select a dataset that has details of tactics used in promotions based on spend types.
9. Click **Select Account Plan Dataset**, and then select the dataset that has the details of the account.
10. Click **Select Exported Measure Codes Dataset**, and select the dataset that has the details of the KPIs exported for each promotion, tactic, and account Plan.
11. Click Looks good, next.
12. Name your app, and click Create.
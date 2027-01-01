---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64a0e42c72e118c8a56fb170c7fd37c9ce5d79c276c891a88dc706ec0881d536
title: Recipe in Trade Promotion Effectiveness
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_recipe_tpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_recipe_tpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dc659a1f3698249d01c060b818b57b289167393020f54f62a3de66f543db393
description: Keep the data in your analytics app current by scheduling a recipe to update it regularly.
products:
  - Consumer Goods
release: "264"
---
# Recipe in Trade Promotion Effectiveness

Keep the data in your analytics app current by scheduling a recipe to update it regularly.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Consumer Goods Cloud Trade Promotion Management for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions</td></tr></tbody></table>

To update the data in the Trade Promotion Effectiveness app:

- [Sync the data](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_schedule_replication.htm&type=5&language=en_US)before you run the recipe
- Use the CG TPE Workflow recipe
- [Schedule a Recipe](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_job_recipe_schedule.htm&type=5&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Mulesoft updates CRMA datasets incrementally every day and with full-load data on weekends. CRM Analytics recipe uses these updated datasets to show the dashboards.
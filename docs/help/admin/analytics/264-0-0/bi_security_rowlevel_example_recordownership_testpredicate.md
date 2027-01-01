---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6741caed4fb9926f9140f4afb73290690e8af49b37211c77a31de8aff058753d
title: Test Row-Level Security for the Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_rowlevel_example_recordownership_testpredicate.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_rowlevel_example_recordownership_testpredicate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2776d695eaf628d1d32165bfe7a0c4453ed93e49d970bc3399587d671f2e7cc
description: You must verify that the predicate is applied properly and that each user can see their own sales targets.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Test Row-Level Security for the Dataset

You must verify that the predicate is applied properly and that each user can see their own sales targets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

1. Log in to CRM Analytics as Keith.
2. Open the SalesTargets dataset.
    
    As shown in the following lens, notice that Keith can see only his sales target.
    
    ![Keith sees only his sales target in the SalesTargets dataset.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_salestargets_keith_predicate_csv.png)
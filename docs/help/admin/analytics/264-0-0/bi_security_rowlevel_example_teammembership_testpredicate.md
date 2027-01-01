---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ddb6a59f340ce323439c2a2cc45ab81c432c06220cee12edec805349e17a785e
title: Test Row-Level Security for the Dataset
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_rowlevel_example_teammembership_testpredicate.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_rowlevel_example_teammembership_testpredicate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5ac8ecb7c85e4791785dde38fefd5a26d22adbd864f28040d0d99830735e63a
description: You must verify that the predicate is applied properly and that each user can see the appropriate opportunities.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Test Row-Level Security for the Dataset

You must verify that the predicate is applied properly and that each user can see the appropriate opportunities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

1. Log in to CRM Analytics as Lucy.
2. Open the OppTeamMember opportunity.
    
    Notice that Lucy can’t view the opportunity associated with the opportunity team anymore because she is not a member of the team.
    
    ![Lucy sees no opportunities.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_opportunities_lucy_predicate_oppteammember.png)
3. Log out and now log in as Bill.
    
    Bill can view the opportunity that is shared by the opportunity team of which he is a member.
    
    ![Bill can see the opportunity that is associated with the opportunity team of which he is a member.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_opportunities_bill_predicate_oppteammember.png)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f41a12734e3178b18275ba7ec003d7923605b911fdd222e28d0928d888f7d85
title: Understand Visit Task Recommendation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_task_recco_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_task_recco_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e8dffdd48ff2ebce55c0656eaae521f6225ece60b18f0befe1b3d5b03647c3e
description: The target object of a Visit Task recommendation can be an Assessment Task or an RVKPI. When you schedule an Assessment Task recommendation, a task is created. And when you schedule an RVKPI type recommendation, a KPI is created for an existing task. When you schedule Assessment Task recommendations and the related RVKPI recommendations, both tasks and their KPIs are created.
products:
  - Consumer Goods
release: "264"
---
# Understand Visit Task Recommendation

The target object of a Visit Task recommendation can be an Assessment Task or an RVKPI. When you schedule an Assessment Task recommendation, a task is created. And when you schedule an RVKPI type recommendation, a KPI is created for an existing task. When you schedule Assessment Task recommendations and the related RVKPI recommendations, both tasks and their KPIs are created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

You can schedule a visit task recommendation from the AI Visit Task Recommendation object. Or you can schedule recommendations from the related list of these objects.

- AI Visit Recommendation
- AI Visit Task Recommendation Request
- Visit

The related list of AI Visit Recommendation and AI Visit Task Recommendation Request objects shows only the Assessment Task type recommendation if Parent ID is defined in the task recommendation flow. Otherwise, all recommendations are displayed.

The related list of AI Visit Recommendation and AI Visit Task Recommendation Request objects displays only the Assessment Task type recommendation. But while scheduling a recommendation from the Visits related list, you can schedule its related recommendations.
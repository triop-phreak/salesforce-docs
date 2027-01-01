---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eaccaa17f77d8fd60a78a4e83e14e7670a7b0198d34acca89ade28a63a92c8ba
title: Assessment Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_user_retailvisitkpi.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_retailvisitkpi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cf3313b9d86cee160b53c8b6abe14fde413ace8105efe4d6554dfe422c660ab
description: When you assign an action plan template to a visit, assessment tasks and retail visit KPIs are created. Assessment tasks are created based on the assessment task definitions in your action plan template and the retail visit KPIs are created based on retail store KPIs.
products:
  - Consumer Goods
release: "264"
---
# Assessment Tasks

When you assign an action plan template to a visit, assessment tasks and retail visit KPIs are created. Assessment tasks are created based on the assessment task definitions in your action plan template and the retail visit KPIs are created based on retail store KPIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Retail visit KPIs are created if Consumer Goods Cloud is activated in your org. Along with the Consumer Goods Cloud, if the Financial Services, Health, or Public Sector cloud is activated, and the Partner Visit Management preference is enabled in any of these clouds, then retail visit KPIs aren’t created.

The store product display order and the assessment task indicator definition display order decide the retail visit KPI sequence. The store product display order takes priority over the assessment task indicator definition display order. So, in retail visit KPI records, the store display order appears as the primary display order and the assessment task definition display order appears as the secondary display order. Thus, the store product display order decides the retail visit KPI sequence within a task. But if multiple assessment indicators are defined for a product, then all the retail visit KPIs have the same primary display order. Then, the assessment task indicator definition display order decides the retail visit KPI sequence. If a retail visit KPI doesn’t have a display order, it appears at the bottom of the KPI list.

Based on the Assessment Definition Task Type, these Assessment Tasks are created.

- Planogram Check: If the following conditions are fulfilled, retail visit KPIs are created for a planogram check task.
    - Retail Store KPI is available for Assessment Indicator Definition and Assessment Task Definition associations.
    - In the Retail Store KPI, the Planogram field isn’t empty.
    - In-Store Location Category and Products mentioned in the Retail Store KPI match the In-Store location and Product association.
- Promotion Check: If the following conditions are fulfilled, retail visit KPIs are created for a promotion check task. Retail Visit KPIs are created irrespective of whether a promotion is associated with a retail store, retail store group, or an account.
    - Retail Store KPI is available for Assessment Indicator Definition and Assessment Task Definition associations.
    - In the Retail Store KPI, the Promotion field isn’t empty.
- Custom Task: If the following conditions are fulfilled, retail visit KPIs are created for a custom task.
    - Retail Store KPI is available for Assessment Indicator Definition and Assessment Task Definition associations.
    - In the Retail Store KPI, the Custom Context field isn’t empty.
- Inventory Check: If the following conditions are fulfilled, retail visit KPIs are created for an inventory check task.
    - Retail Store KPI is available for Assessment Indicator Definition and Assessment Task Definition associations.
    - In the Retail Store KPI, the Custom Context, Promotion, and Planogram field is empty.

#### See Also

- [Prerequisites for Creating an Assessment Task Definition](https://help.salesforce.com/s/articleView?id=ind.retail_concept_user_prereq_inv_check.htm&release=264.0.0&type=5 "To enable your field reps to capture required data while performing, you must create and associate relevant records. For example, if you create an inventory check task but don't associate it with an in-store location, field reps wouldn’t know where in the store the task must be performed.")
- [Associate a Product with a Store](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_prod_store.htm&release=264.0.0&type=5 "Associate products with stores to easily track products sold at a specific store. You can mark the top-selling products as favorites and also enter a display order for each product. Display order determines the sequence of products whose assessment indicators are to be captured when performing a task. When account hierarchy for products is enabled, the products that are assigned to a retail store parent account are automatically available to all stores in that account hierarchy. Besides retail store, you can assign products to an account, or a retail store group.")
- [Associate an Assessment Task Definition to an Assessment Indicator Definition](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_assoc_atd_aid.htm&release=264.0.0&type=5 "You can add an assessment task definition in an action plan template after the assessment task definition is associated with an assessment indicator definition.")
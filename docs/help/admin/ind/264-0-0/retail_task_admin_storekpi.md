---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40969ddadd86ec117c7598d9a716e1f32f765edcbd133669a574f90203b43815
title: Create a Retail Store KPI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_storekpi.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_storekpi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92716d475e879f39b5c9f97047c8b3b01bcb874dbc748eb4f3080060a5b0700b
description: Create Retail Store KPIs (RSKPIs) to define targets for assessment indicator definitions. Also, associate an assessment indicator definition to a store group and to a product, a promotion, a planogram, or a custom object.
products:
  - Consumer Goods
release: "264"
---
# Create a Retail Store KPI

Create Retail Store KPIs (RSKPIs) to define targets for assessment indicator definitions. Also, associate an assessment indicator definition to a store group and to a product, a promotion, a planogram, or a custom object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4424e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4424e63 ">To create a retail store KPI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4424e63 ">
              <p>CGCloud KAM OR CGCloud Sales Support</p>
              <p>OR</p>
              <p>CGCloud Business Admin OR CGCloud
                Retail Business Admin</p>
              <p>OR</p>
              <p>CGCloud Supervisor</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Supervisor User
                AND CGCloud Retail User</p>
            </td>

          </tr>
        </tbody>
      </table>

Considerations while creating a Retail Store KPI:

- One Assessment Task Definition can be associated with multiple Assessment Indicator Definitions. For an Assessment Indicator Definition, there can be one or more Retail Store KPIs.
- There’s no restriction on which Assessment Indicator Definitions can be associated with an Assessment Task Definition.
- If you have two Retail Store KPIs with the same Assessment Indicator Definition, product, retail store group and KPI Type and use them for a visit against the same retail store. One of the Retail Store KPI is treated duplicate and only one Retail Visit KPI is generated.
- If you have two Retail Store KPIs with the same Assessment Indicator Definition, product, and retail store group but different KPI Type. In that case, one Retail Visit KPI for each of the Retail Store KPIs is generated. Even a blank KPI Type is treated as a unique combination.
- If a Retail Store is a part of two Retail Store Groups and a Retail Store KPI is associated with each Retail Store Group. Based on the priority associated with store assignment to the Retail Store Group, the Retail Store KPI associated with the Retail Store Group of higher priority is considered.
- KPI type is a pick list in RSKPI and is used in planogram Check.

1. From the App Launcher, find and open **Retail Store KPIs** , and then click **New**.
2. Select these options.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d4424e127-option" id="d4424e131">Retail Store Group</th><td style="vertical-align:top;" headers="d4424e127-desc d4424e131">Required because KPIs can’t be defined at a store level.</td></tr><tr class=""><th style="vertical-align:top;" headers="d4424e127-option" id="d4424e140">In-Store Location Category</th><td style="vertical-align:top;" headers="d4424e127-desc d4424e140">Required if all in-store locations across the store group in this category must inherit the KPI.</td></tr><tr class=""><th style="vertical-align:top;" headers="d4424e127-option" id="d4424e149">Product</th><td style="vertical-align:top;" headers="d4424e127-desc d4424e149">Required if you have inventory check tasks for the store group.</td></tr></tbody></table>
3. Select the assessment indicator definition that you’re defining the targets for.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note If you plan to associate more than one inventory check, planogram check, or promotion check tasks in one action plan template, ensure that while defining the Retail Store KPI for the same task type, you assign different assessment indicator definitions. If two tasks of the same type have the same assessment indicator, and are assigned to the same action plan template, duplicate Retail Visit KPI records are generated.
4. Select the unit of measure for capturing actual values against the assessment indicator definition targets.
5. Select a KPI type for defining the business type of the assessment indicator definition:
    
    - Facing
    - Share of Shelf
    - Out of Stock
    - Inventory
    - Price
    - Revenue
    
    KPI Type is also used to determine key performance metrics such as Avg Facing Compliance, Avg Out-of-Stock Compliance, or Avg Price Compliance. See [Calculate Key Performance Indicators](https://help.salesforce.com/s/articleView?id=ind.retail_concept_analytics_calculate_kpis.htm&type=5&language=en_US) for more information on the key performance metrics.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note There’s no correlation between the Task type of Assessment Task Definition Task and KPI Type of Retail Store KPI.
6. Enter the dates for these fields.
    - Effective From: The date that the target’s validity begins.
    - Effective To: The date that the validity of the target ends.
7. To associate KPI information for a product category, select the product category.
8. Depending on the check task, select a planogram or a promotion.
9. For a custom task, select an object in Custom Context, and then select a record for the object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note You can select any standard or custom object to create a custom task if the task’s HasActivities attribute is enabled. To identify an object with the HasActitvities attribute enabled, check if the object is listed as related to the Task object.
10. Define the target value for the assessment indicator.
    
    If you have an active sales agreement, targets are automatically filled. Otherwise, you can enter the targets in number, boolean, date time, decimal, and text formats.
11. Select the data types for these KPIs:
    - Share of Shelf: Decimal
    - Facing: Number
    - Out of Stock: Boolean
12. Save your changes.
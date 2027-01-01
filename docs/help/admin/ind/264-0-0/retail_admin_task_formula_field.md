---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 960dcbe0b575bc837f9ce2b1818d7f289252beee0182e95aee3ec23d1af70bde
title: Create Formula Fields on Consumer Goods Objects (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_admin_task_formula_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_admin_task_formula_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07720648fdd88972b9df8da94ad2379ac13cc2917da0fe2f62e6c31cd8ab981a
description: Custom formula fields can help you access and understand data at a glance without any manual calculations. Values in formula fields are automatically calculated based on other fields. You can create custom formula fields on some of the key Consumer Goods objects.
products:
  - Consumer Goods
release: "264"
---
# Create Formula Fields on Consumer Goods Objects (Base Model)

Custom formula fields can help you access and understand data at a glance without any manual calculations. Values in formula fields are automatically calculated based on other fields. You can create custom formula fields on some of the key Consumer Goods objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. From Setup, open Object Manager, and select the object that you want to create formula fields on.
    
    You can create formula fields on any of these objects:
    
    - Assessment Indicator Definition
    - Assessment Task
    - Assessment Task Content Document
    - Assessment Task Definition
    - Assessment Task Indicator Definition
    - Assessment Task Order
    - Assortment
    - Assortment Product
    - Delivery Task
    - In-Store Location
    - Promotion
    - Promotion Channel
    - Promotion Product
    - Promotion Product Category
    - Retail Location Group
    - Retail Store
    - Retail Store KPI
    - Retail Visit KPI
    - Store Action Plan Template
    - Store Assortment
    - Store Product
    - Visit
    - AI Visit Recommendations
    - AI Visit Recommendation Requests
    - Image
2. Select **Fields & Relationships**, and then click **New**.
3. From the Data Type list, select **Formula**, and click **Next**.
4. Enter a field label and select a formula return type.
5. Click **Next**.
6. Enter your formula and click **Check Syntax** to ensure its syntactical accuracy.
7. Optionally, enter a description and help text for the formula field, and click **Next**.
8. Save your changes.

#### See Also

- [Create Formula Fields](https://trailhead.salesforce.com/en/content/learn/v/projects/customize-a-salesforce-object/create-formula-fields)
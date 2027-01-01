---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de8ec2e597c16232e7c9957f122704ce1d9b4c2dc07cf0d0dcefccdb8c1a78f2
title: Configure Store Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03bba86a4a743b8558eff0fc096adb3c0da20f5c19d1236f4f439a2eaf29cdfd
description: Completing these setup steps in order to configure store check. Each stage builds on the one before it. For example, you can't assign KPIs to a task definition until the task definition exists, and you can't publish an action plan template until it references your task definitions.
products:
  - Life Sciences
release: "264"
---
# Configure Store Check

Completing these setup steps in order to configure store check. Each stage builds on the one before it. For example, you can't assign KPIs to a task definition until the task definition exists, and you can't publish an action plan template until it references your task definitions.

After you complete all these steps, field reps see the resulting tasks in the Store Check tab whenever you create a Visit for a store.

Before you begin, make sure you have setup these records.

- Product records for physical and sellable products, and sync these records with Life Sciences Marketable Product. See [Configure Products and Product Types](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_configure_products_product_types.htm&type=5&language=en_US).
- Business accounts representing stores.

## Set Up Products and Territories

Create Product Territory Availability records to control which products are visible in which territories.

1. From the App Launcher, find and select **Product Territory Availability**.
2. Click **New**.
3. Select a product, and then select a territory.
4. Select the purpose as **Visit**.
5. Set the status as **Draft**.
6. Select the **Alignment Type**:
    - **Territory Inclusion**: To include products in the selected territory.
    - **Territory Exclusion**: To exclude products from the selected territory.
    - **Territory and Subordinates Inclusion**: To add a product to a specific territory and all its child territories.
7. Save your changes.
8. Repeat steps 2–7 for all your products.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note A background job automatically generates a Product Territory Detailed Availability record for each Product Territory Availability record set to Queued status. Products become visible in a product catalog only when their corresponding Product Territory Detailed Availability record exists.

## Create Assortments

Create a curated list of products for each store.

1. Create assortments with Usage Type set to Store Check. See [Create an Assortment](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_assortments.htm&type=5&language=en_US).
2. Associate each product with an assortment, and optionally mark the product as required. See [Add Products to a Product Assortment](https://help.salesforce.com/s/articleView?id=ind.cg_task_add_products_product_assortment.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Products marked as required on the Assortment Product record are always saved as part of the store check, even if the field user doesn't enter any KPI values for them. This makes sure that priority products are always recorded as part of the visit.
3. Associate the assortment with a store to define the exact product list that appears when field reps conduct store checks. See [Add a Customer to an Assortment](https://help.salesforce.com/s/articleView?id=ind.cg_task_user_add_a_customer_to_the_assortment.htm&type=5&language=en_US).

To automate store assortment record creation, or to assign assortments to stores in bulk, see [Create Store Assortments in Bulk](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_store_assortments_bulk.htm&release=264.0.0&type=5 "Using account segmentation, group accounts (stores) that share the same assortments, and assign assortments to multiple stores at once, instead of assigning them manually one by one.").

## Define Assessment Task Definitions

Define the store check tasks that appear as tabs on the Store Check execution page. See [Create an Assessment Task Definition](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_ataskd.htm&type=5&language=en_US).

## Define KPIs

Define the detailed checks that fall under a task, such as stock availability and gaps, product display and placement, and promotional compliance. See [Create an Assessment Indicator Definition](https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aid.htm&type=5&language=en_US).

Review the list of data types supported in Life Sciences Cloud before creating an assessment indicator definition. See [Assessment Indicator Definition Data Types](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_aid_data_types.htm&release=264.0.0&type=5 "An Assessment Indicator Definition (AID) is a key performance indicator (KPI) that your field reps measure during a store check visit. Each AID has a data type that determines how reps enter values on their mobile device.").

The Default Comparison Rule field defines the relationship between target and actual values. For example, if the default comparison rule is set to `greater than or equal to`, the actual value must be greater than or equal to the target value. Otherwise, the indicator is treated as an anomaly for that product.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Anomaly detection isn't supported for assessment indicators with the Text data type.

Define picklist values for KPIs. See [Define Picklist Values for an Assessment Indicator Definition](https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aidv.htm&type=5&language=en_US).

Associate KPIs to a task definition to reuse indicators across multiple tasks. For example, create an Inventory Check assessment task indicator definition and associate it with Stock Count as one of the KPIs. See [Associate an Assessment Task Definition to an Assessment Indicator Definition](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_assoc_atd_aid.htm&type=5&language=en_US).

## Define Retail Store KPIs

Define the KPI that must be measured during a store check.

1. In the Custom Context field, select **Assortment Product**. This makes sure that the KPI applies only to the selected product within the defined assortment for a given store.
2. For the Product field, select the product of the assortment added as custom context. If you don't select a product, or you select a product that isn't part of the territory, field reps don't see the target values for Retail Store KPIs. See [Create a Retail Store KPI](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_storekpi.htm&type=5&language=en_US).
3. For picklist datatype, set a pre-defined value as target. For example, for a Position indicator, values might be Eye Level and Head-Level. See [Define Target Values for a Picklist AID](https://help.salesforce.com/s/articleView?id=ind.cg_retail_task_user_create_aiv.htm&type=5&language=en_US).

## Create and Publish an Action Plan Template

1. Create an action plan template. See [Create an Action Plan Template](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_createactionplan_template.htm&type=5&language=en_US).
2. Group assessment task definitions and link them to the Visit object. See [Associate an Assessment Task Definition to an Action Plan Template](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_add_atd_apt.htm&type=5&language=en_US). Make sure you configure these settings.
    - Select **LS Store Check** as the Action Plan Type to indicate that these tasks are related to store check execution.
    - Select **IsRequired** to make a task mandatory within the template, and add a value for Display Order to control the sequence field reps see on the Store Check execution page.
3. Confirm the accuracy of the template, then publish it. After you publish an action plan template, you can't edit it. See [Publish a Template](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_publish_template.htm&type=5&language=en_US).

## Assign the Action Plan Template

Create an Action Plan Template Assignment record to associate an action plan template (APT) with a store assortment or an assortment. This makes products from an assortment appear as assessment tasks for a store check.

- Assigning an APT to an assortment applies the template's tasks to every store that has that assortment, without requiring to associate store assortment to each template.
- If one assortment is associated with multiple APTs, then the assortment appears in multiple tabs.
- If APTs are assigned to both store assortment and assortment, then the tasks for the APT assigned with the store assortment are added to the store check because the store assortment association takes priority.
- If two APTs share the same assessment task definition and are both assigned to the same assortment, the tasks merge into a single tab, combining indicators from both templates. Templates with different tasks appear as separate tabs.

- **[Assessment Indicator Definition Data Types](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_aid_data_types.htm&release=264.0.0&type=5)**  
    An Assessment Indicator Definition (AID) is a key performance indicator (KPI) that your field reps measure during a store check visit. Each AID has a data type that determines how reps enter values on their mobile device.
- **[Product Visibility for Store Check Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_product_visibility.htm&release=264.0.0&type=5)**  
    The action plan template (APT) to assortment assignment determines which products your reps see for each store check task. Link an APT to an assortment to set the product scope for that task, and let the Life Sciences Commercial mobile app merge or separate tasks automatically based on your assignments.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 021abc2fd46396c3237821e7ae20b2d1c571c945c4e33a966644aea9cc6bf2ad
title: Set Up Store Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79070cb8da56e8ddbc911ba9ab992134d414ac9206337996f06e6506253c99a8
description: Store Check helps your field reps assess retail conditions, such as product availability, display and promotional compliance, during a store visit. Configure products, assortments, assessment tasks, and other relevant elements, and assign them to individual accounts (stores) based on their specific business needs and opportunities. Together, these building blocks turn a single store check into a structured, repeatable assessment, enabling consistent in-store execution and generating actionable insights.
products:
  - Life Sciences
release: "264"
---
# Set Up Store Check

Store Check helps your field reps assess retail conditions, such as product availability, display and promotional compliance, during a store visit. Configure products, assortments, assessment tasks, and other relevant elements, and assign them to individual accounts (stores) based on their specific business needs and opportunities. Together, these building blocks turn a single store check into a structured, repeatable assessment, enabling consistent in-store execution and generating actionable insights.

## What Store Check Does

Store Check structures how field reps assess retail conditions—stock availability, product placement, and promotional compliance—during a store visit. Instead of scrolling through a full catalog, reps see only the products and checks relevant to the specific store they're visiting, on the Life Sciences Cloud mobile app for iPad. Behind that focused experience is a data model that connects several Salesforce objects such as products, territories, assortments, assessment tasks, and KPIs.

Configure these building blocks one time, and Store Check applies them automatically to every qualifying visit. So, reps spend their time collecting data instead of hunting for the right products or metrics to check. When a rep completes a store check, the results roll up into Retail Store KPI records, such as products out of stock or displayed below eye level, so account teams can prioritize follow-up.

## Products, Territories, and Assortments Define What Reps See

Store check starts with the products that your company sells, created as Product2 records and grouped by product family, such as Wellness. Product family controls how products are organized on the mobile app. Product Territory Availability records extend or restrict the territories for a product. A background job generates a matching Product Territory Detailed Availability record for each product.

Assortments narrow that broader catalog to a curated list for Store Check. An assortment with UsageType set to Store Check holds the specific products a rep assesses. Marking a product as required guarantees that the product is always recorded during a visit, even if the rep doesn't enter a KPI value for it. Associating an assortment with a store (a business account) defines the exact product list that appears when a rep opens store check for that account. For companies managing many stores, account segmentation and flows can automate assortment and store assortment record creation instead of assigning them one at a time.

## Assessment Tasks and KPIs Define What Reps Check

Assessment task definitions determine the tabs that appear on the Store Check execution page, such as Inventory Check or Product Display. Each task groups one or more assessment indicator definitions, the KPIs that define the specific checks within it, such as stock availability, shelf placement, or promotional compliance.

A default comparison rule on each KPI defines the relationship between target and actual values. For example, if the rule is set to`greater than or equal to`, then an actual value below the target is flagged as an anomaly for that product. Reusing indicators across multiple task definitions keeps KPIs consistent. For example, associate a Stock Count indicator with both an Inventory Check task and a Promotional Compliance task.

Retail Store KPI (RSKPI) records tie a specific KPI to a specific product within an assortment for a store and contains the target value for the KPI for the assortment product. Set the Custom Context for RSKPI to Assortment Product. Selecting a product that isn't part of the store's territory or assortment means that reps don't see target values for that KPI, so the product-to-assortment relationship must be accurate for the check to work as expected. Target pre-defined values, created as Assessment Indicator Value records, give reps a benchmark—such as Eye Level for a position indicator—to compare against what they observe in-store.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Life Sciences Cloud doesn't support anomaly detection for Text type indicators.

## Action Plan Templates Bring Tasks Into a Visit

An action plan template groups assessment task definitions and links them to the Visit object, so field reps see the right set of tasks when they perform a store check. Setting Action Plan Type to `LS Store Check` marks a template as store-check-specific. Within the template, IsRequired makes a task mandatory, and Display Order controls the sequence field reps see on the Store Check execution page. Publishing a template locks it—after you publish, you can't edit it, so confirm the task list and order first.

An Action Plan Template Assignment record connects a published template to an assortment or store assortment, and that connection is what makes an assortment's products appear as assessment tasks during a store check. Assigning a template to an assortment applies its tasks to every store that has that assortment, without a separate assignment for each store. If a store has multiple assortments, tasks from templates assigned to any of them appear together. When two templates share an assessment task definition and are both assigned to the same assortment, their indicators merge into a single tab. Templates with different tasks appear as separate tabs.

## How the Pieces Come Together During a Visit

After products, assortments, assessment tasks, KPIs, and a published action plan template are in place, Store Check runs without more admin work. Add a Store Check tab on the Visit record page. This tab surfaces the tasks and KPIs defined by the templates assigned to the store's assortments when you create a visit for a store.

Field reps work through each task, and record KPIs for required products. The comparison rules configured for each KPI flag anomalies in near real time, so store checks aren't just a data-entry exercise—they surface issues, such as low stock count or a misplaced display, worth acting on during the visit. Products, territories, assortments, and templates are reusable across stores and visits, so most of the setup work happens one time, not per visit. For the complete configuration walkthrough, see [Configure Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure.htm&release=264.0.0&type=5 "Completing these setup steps in order to configure store check. Each stage builds on the one before it. For example, you can't assign KPIs to a task definition until the task definition exists, and you can't publish an action plan template until it references your task definitions.").

- **[Get Your Org Ready for Store Check Users](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_get_org_ready_users.htm&release=264.0.0&type=5)**  
    Before you start setting up Store Check for Life Sciences Cloud, make sure that you have the required profiles and permission sets.
- **[Considerations for Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_limitations.htm&release=264.0.0&type=5)**  
    Review these considerations before you configure targets, action plan templates, and product assignments for store check.
- **[Turn On Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_turn_on.htm&release=264.0.0&type=5)**  
    To help field reps perform store checks during a visit, turn on the feature in your org.
- **[Configure the Visit Page](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_visit_page.htm&release=264.0.0&type=5)**  
    Add the Store Check Lightning component to a custom tab on the Visit record page so field reps can complete store check assessments during their visits. This requires a dedicated record type and a Lightning page for the Visit object, configured to work together.
- **[Set Up Store Visit Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_generic_workflow.htm&release=264.0.0&type=5)**  
    Workflow governs what a field rep can do to a visit at each stage of a store check, and it can capture the rep's location when a visit starts and ends. Configuration is stage-based: reps can create, edit, or delete a visit while it's in Planned or In Progress status, but after a visit reaches the Completed status, the record locks and can't be edited. A rep can't retroactively change what happened during a completed store check.
- **[Set Up Product Images for Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_product_images.htm&release=264.0.0&type=5)**  
    Product images give field reps a visual reference for identifying items during a store check, especially when they're offline on an iPad. Store Check shows these images from a Base64-encoded custom field on the Product2 object, so the image travels with the record and works without a live connection.
- **[Configure the Store Check Settings in the Admin Console](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure_admin_console.htm&release=264.0.0&type=5)**  
    Define how your field users capture, search, and view store check data, including photo uploads and product field sets. Also, configure geolocation settings, such as the maximum distance field reps must be from a store to start a visit.
- **[Configure Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_configure.htm&release=264.0.0&type=5)**  
    Completing these setup steps in order to configure store check. Each stage builds on the one before it. For example, you can't assign KPIs to a task definition until the task definition exists, and you can't publish an action plan template until it references your task definitions.
- **[Create Store Assortments in Bulk](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_store_assortments_bulk.htm&release=264.0.0&type=5)**  
    Using account segmentation, group accounts (stores) that share the same assortments, and assign assortments to multiple stores at once, instead of assigning them manually one by one.
- **[Set Up Action Plan Sharing](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_setup_action_plan_sharing.htm&release=264.0.0&type=5)**  
    To share previous store check data with field reps based on their territory, create a store check batch job. This batch job shares action plans and associated assessment tasks based on visits shared with field reps.
- **[Extend Store Check Capabilities](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_extend_capabilities.htm&release=264.0.0&type=5)**  
    Extend store check beyond core visit tracking with surveys, multilingual field translations, and presentation content, so field users can capture structured survey responses, work in their own language, and launch Intelligent Content presentations, all during a visit.
- **[Mobile Configuration for Store Check](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_mobile_configuration.htm&release=264.0.0&type=5)**  
    Configure the object metadata cache for supported store check objects and generate a metadata cache to make sure that your sales reps can access the Store Check execution page in the Life Sciences Cloud mobile app.
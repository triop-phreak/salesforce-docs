---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dbd0c2f8d36e740f63da787a2ca94bd9fb99e9482b9fe742fa0cfbe2d131d414
title: Set Up Your Org for Retail Execution (Base Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_concept_admin_setupre.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_setupre.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf206b0f05fbb3880aaa1917dedefcd435a12dc293acb44258d7f46e5b71f875
description: To prepare your org and set up Retail Execution for Base model, follow these steps in order. Complete these steps before you can start working with Retail Execution.
products:
  - Consumer Goods
release: "264"
---
# Set Up Your Org for Retail Execution (Base Model)

To prepare your org and set up Retail Execution for Base model, follow these steps in order. Complete these steps before you can start working with Retail Execution.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

1. **[Launch the Consumer Goods App (Base Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_launch_cg_app.htm&release=264.0.0&type=5)**  
    The Consumer Goods app provides all the Consumer Goods resources in one place (in the form of object tabs) and makes it easier for administrators to create, configure, and manage those resources. Assign the Consumer Goods app to the user profile of your admin who will create and manage Consumer Goods resources.
2. **[Explore the Consumer Goods Setup Assistant (Base Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_setup_assistant.htm&release=264.0.0&type=5)**  
    The Consumer Goods app includes a Consumer Goods Setup Assistant tool that you can use to perform key setup tasks. Alternatively, you can perform these tasks from Setup and object tabs in the Consumer Goods app.
3. **[Configure Retail Execution Users and Permissions (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_configureuser.htm&release=264.0.0&type=5)**  
    Let’s learn about the various personas involved in Retail Execution. You can configure your users and assign the Retail Execution permission sets to provide access to visits, tasks, and more.
4. **[Enable Features for Retail Execution (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_enable_features.htm&release=264.0.0&type=5)**  
    To use Retail Execution, you must enable it in your org. Also, configure your org to use action plan templates to assign visit and enable your field reps to use maps and notes.
5. **[Create a User Profile for Consumer Goods Objects (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_create_user_profile.htm&release=264.0.0&type=5)**  
    Give your users access to the required objects by assigning a user profile. To manage access, you can set and change the standard object permissions.
6. **[Provide Access to Consumer Goods Mobile App (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_mobileconfiguration.htm&release=264.0.0&type=5)**  
    Give access to your users to use the Consumer Goods Mobile App.
7. **[Set Up Sharing Rules for Retail Stores (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_admin_setup_sharing_rules.htm&release=264.0.0&type=5)**  
    Starting Spring ’21, the Retail Store and Account objects share a Master Detail relationship, which allows Retail Store to inherit sharing rules from Account. So, it’s not required to define custom sharing rules separately for Retail Store. We’ve added an attribute, **isTopLevelWithMD**, to the Retail Store object and made the default sharing model as **Controlled by Parent**.
8. **[Create Formula Fields on Consumer Goods Objects (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_admin_task_formula_field.htm&release=264.0.0&type=5)**  
    Custom formula fields can help you access and understand data at a glance without any manual calculations. Values in formula fields are automatically calculated based on other fields. You can create custom formula fields on some of the key Consumer Goods objects.
9. **[Field History Tracking for Consumer Goods Objects (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_admin_concept_history_tracking.htm&release=264.0.0&type=5)**  
    You can track field history for all custom objects and most of the standard objects in Consumer Goods.
10. **[Add Visits to the Retail Store Related List (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_admin_task_add_visits_rsrl.htm&release=264.0.0&type=5)**  
    With Visits added to the Retail Store related list, you can see all the visit-related information for a retail store. You can also create visits from the related list. The default fields for the related list are VisitID, Visit Date, Visitor, and Visit Priority. You can change the field defaults to your business requirements.
11. **[Add Orders to the Retail Store Related List (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_admin_task_add_orders_rsrl.htm&release=264.0.0&type=5)**  
    Add Orders to the Retail Store related list so you can see all the orders that are placed for a store. You can also create orders from the related list. The default fields for the related list are Order ID, Order Amount, and Order Date. You can change the field names to your business requirements.
12. **[Create Lightning Pages for Consumer Goods (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_createpage.htm&release=264.0.0&type=5)**  
    Using the Lightning App Builder, you can build user interfaces for field reps that work perfectly on mobile devices, without writing a single line of code. Create an app page to give your field reps easy access to objects that are the most important to them. You can also create record pages to give field reps a customized view for each object’s records.
13. **[Enable Chatter, Notes, and Attachments (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_admin_task_enable_chatter.htm&release=264.0.0&type=5)**  
    Add notes and attachments to the related list of Consumer Goods objects. And you can enable Chatter for the objects.
14. **[Create a Custom Component for a Component Task (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_admin_concept_create_custom_comp.htm&release=264.0.0&type=5)**  
    Create a Lightning component and ensure that the component has the lightning:isUrlAddressable interface.
15. **[Set Up Flows for Retail Execution (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_createflows.htm&release=264.0.0&type=5)**  
    To help your sales managers work around the limited list of task types they can assign, you can use your logic and create flows for those activities. Sales managers can then add the new flows for activities such as product demos to their action plan templates, and eventually to visits.
16. **[Configure Salesforce Maps for Retail Stores (Base Model)](https://help.salesforce.com/s/articleView?id=ind.retail_concept_admin_setup_sfmaps.htm&release=264.0.0&type=5)**  
    Configure a Nearby Map Component with an appropriate layer to help your sales managers visualize and track their territories. For example, you can create a component with a layer to display retail stores and add the component to the Promotion record page. When on the Promotion page, sales managers can view the retail stores running the promotion in a map-based interface.
17. **[Set Up Salesforce Calendar for Visit Scheduling (Base Model)](https://help.salesforce.com/s/articleView?id=ind.cg_concept_salesforce_calendar.htm&release=264.0.0&type=5)**  
    With Salesforce Calendar, sales managers can avoid scheduling conflicts because they can see the visits assigned to their field reps. The visits appear as events on their calendars. Field reps can also check their calendars for scheduled visits and plan their day accordingly.
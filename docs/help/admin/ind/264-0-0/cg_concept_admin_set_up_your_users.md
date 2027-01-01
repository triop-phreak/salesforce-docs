---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 424216c0e352db5b577655845381d7ffbbd6879da473d31425b8ba6a129e0ed5
title: Set Up Retail Execution Users (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_set_up_your_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_set_up_your_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60fe74e29991e91b1f63f562ee282f2e5bd39edc9b77ed5ad179c293ceccddd1
description: "Users in your company perform different sets of activities. You can broadly divide your users into three groups: admins, supervisors, and reps. For your users to be able to perform their day-to-day activities, give them permission and access to the appropriate groups."
products:
  - Consumer Goods
release: "264"
---
# Set Up Retail Execution Users (Enhanced Model)

Users in your company perform different sets of activities. You can broadly divide your users into three groups: admins, supervisors, and reps. For your users to be able to perform their day-to-day activities, give them permission and access to the appropriate groups.

- **[Permission Sets for Retail Execution Users (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_permsets_retail_execution_parent.htm&release=264.0.0&type=5)**  
    Consumer Goods Cloud primarily uses managed permission sets as the standard for all users. These permission sets are mandatory and essential for automatic push upgrades, ensuring seamless access after updates. All customers, including those on pre-Summer ’24 versions, must use or migrate to these managed sets. The unmanaged permission sets are listed for historical reference only.
- **[Maintain Profile Field Permissions (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_permissions_user_profiles.htm&release=264.0.0&type=5)**  
    In managed packages, you can’t package and deploy the field permissions to share Salesforce objects. You can only manually maintain field permissions on Salesforce objects. Without field permissions, when you create an order on a mobile device, the order disappears from the visit agenda and no visit is visible.
- **[Create a User Accountable Record (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_user_accountable.htm&release=264.0.0&type=5)**  
    To let users create tasks, create a user accountable record.
- **[Map a Sales Organization to User (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_map_sales_org_user.htm&release=264.0.0&type=5)**  
    Assign users to a sales org so that users can use Consumer Goods Cloud. You can assign a user to multiple sales orgs. A user can actively work in only one session of the default sales org and can work only with the data of the default sales org consistently. For example, a user who’s assigned to a sales org and is setting up a new activity can assign the accounts, products, and questions related to that particular sales org only.
- **[Map a Mobility Sales Organization to a User (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_assigning_a_user_to_a_sales_organization.htm&release=264.0.0&type=5)**  
    Assign users to the relevant mobility sales org so that your users can sync data from the assigned mobility sales org in the Consumer Goods Cloud offline mobile app.
- **[Create a User Setting Record for Mobile Users (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_user_setting_installation.htm&release=264.0.0&type=5)**  
    To personalize the app for a user, create a user settings record. You must create a record for every Consumer Goods offline mobile app user.
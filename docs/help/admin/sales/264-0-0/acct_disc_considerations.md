---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d35c4037d2abc072f19b38f8e457f7eb192cb67f8dfd38954fcc0a103277099
title: Considerations for Einstein Account Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/acct_disc_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.acct_disc_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 414896da5e060d669c74ab9a995b8bad1745dabb6a8d6a590e67fd5908a92dd0
description: When you set up Einstein Account Management, you must have certain settings configured in your org, and you must have certain objects to populate the dashboards correctly.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Einstein Account Management

When you set up Einstein Account Management, you must have certain settings configured in your org, and you must have certain objects to populate the dashboards correctly.

- Einstein Account Management is powered by CRM Analytics, so you must enable CRM Analytics.
- Einstein Account Management requires you to have Customer Insights version 1.5 or higher enabled and configured. By default, the auto-installed version is prioritized during setup.
- If multiple versions of Customer Insights have been created, Einstein Account Management uses the most recently installed compatible version.
- Einstein Account Management uses the same security predicate as your Customer Insights app. If you selected a custom security predicate from the wizard, it inherits this selection
- Einstein Account Management uses the same field as your Customer Insights app to track the total amount of the opportunity. By default the amount field is used.
- To create the default Einstein Discovery Account Health model, you must have 400 unique accounts that experienced a change in win rate between two specified time periods: 12-6 months ago, and 6 months ago to present. If you don’t yet have enough data, the Einstein Discovery models can’t be created initially. In this case, the app is created without Einstein Discovery models. You can go back later and recreate the app when you later have enough data. For more information about Einstein Discovery specified limits, see [Einstein Discovery Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US).
- To create the default Einstein Discovery Account Upside model, you need at least 400 unique accounts that experienced a change in product count or quantity between two specified time periods. For more information about Einstein Discovery specified limits, see [Einstein Discovery Limits](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_limits.htm&type=5&language=en_US).
- Salesforce recommends that you schedule the Einstein Account Management recipe to run on a regular cadence that is scheduled within 24 hours of your Customer Insights recipes.

Note these requirements for using Einstein Account Management:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note When you turn on CRM Analytics for your org, a default Analytics Integration User is created. This "user" accesses the data within Salesforce when the recipe is used to bring data in as datasets to CRM Analytics. It's important that this user has the proper level of permissions to access your data. For example, the integration user needs have object level access to all the objects from which data you want to pull, and field level access to the fields within those objects. If you have trouble in creating your app or can’t view data, you sometimes must modify either object or field permissions to allow the integration user to access them.

## Recipes, ED Models, Components, and Datasets

The Einstein Account Management Accounts Recipe is used in Einstein Account Management:

- This recipe pulls in Account information and adds multiple aggregated metrics across Opportunities, Tasks, Events, Products, and LineItems.

The Account Health and Account Upside ED Models are created. In addition, the Account Inspector with Predictions component is created. Einstein Account Management uses all the datasets created by Customer Insights. In addition, the Einstein Account Management - Accounts dataset is created:

     
| Dataset Name | Contents | Source | Used by | Security Predicate | Special Requirements |
| --- | --- | --- | --- | --- | --- |
| Einstein Account Management- Accounts | Aggregated data about accounts | Salesforce object -> Recipe | All dashboards | The security predicate is inherited from Customer Insights. By default the predicate is: 'Owner.Role.Roles' == "$User.UserRoleId" || 'OwnerId' == "$User.Id" | None. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_pipe_visibility-264-0-0-production-enus/76b491a7-c350-4faf-85d7-6caf4bb5c527/images/icon_note.png)

Note Because Einstein Account Management uses security predicates in its models, you must set it up from the Setup menu rather than Analytics Studio. This best practice ensures that all records in the dataset are used when training the models. Running setup from Analytics Studio can result in inaccurate or failed models
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 360c3b1d68d1f51505521eb58f9009cc3706913cde5de379ba5650ab061aaced
title: Add Row-Level Security with a Security Predicate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_security_datasets_predicate_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_predicate_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ab3d93b8fef0b66f8389053daff9ea9c9f66d48e4212b505a4fc1ecfb548fb3
description: Applying a predicate to a dataset is more than just defining the predicate expression. You must also consider how the predicate depends on the information in the dataset and where to define the predicate expression.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Add Row-Level Security with a Security Predicate

Applying a predicate to a dataset is more than just defining the predicate expression. You must also consider how the predicate depends on the information in the dataset and where to define the predicate expression.

Define a predicate for each dataset on which you want to restrict access to records. A _security predicate_ is a filter condition that defines row-level access to records in a dataset.

When a user submits a query against a dataset that has a predicate, CRM Analytics checks the predicate to determine which records the user has access to. If the user doesn’t have access to a record, CRM Analytics doesn’t return that record.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

- After creating a dataset, you must make changes to the security settings by editing the dataset. Changes to security settings in the dataflow (rowLevelSharingSource or rowLevelSecurityFilter) or recipe (Security Predicate) have no effect.
- When sharing inheritance is enabled, you can set the security predicate to ‘false’ to block all users not covered by sharing. This predicate is the default when sharing is enabled on datasets.

The predicate is flexible and can model different types of security policies. For example, you can create predicates based on:

- Record ownership. Enables each user to view only records that they own.
- Management visibility. Enables each user to view records owned or shared by their subordinates based on a role hierarchy.
- Territory assignments. Enables each user to view the records in their assigned territory or for child territories in the hierarchy. (Only available with Territory Hierarchy 2.0.)
- Team or account collaboration. Enables all members of a team, such as an opportunity team, to view records shared with the team.
- Combination of different security requirements. For example, you can define a predicate based on the Salesforce role hierarchy, teams, and record ownership.

The type of security policy you implement depends on how you want to restrict access to records in the dataset.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_warning.png)

Warning If row-level security isn’t applied to a dataset, any user that has access to the dataset can view all records in the dataset.

You can create a predicate expression based on the user or information in the dataset. For example, to enable each user to view only dataset records that they own, create a predicate based on a dataset column that contains the owner for each record. If needed, you can load additional data into a dataset required by the predicate.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important

Security predicates referencing $User information require a new user session before a new value is recognized.

The location where you define the predicate varies.

- To create a dataset with a security predicate from a dataflow, add the predicate in the **rowLevelSecurityFilter** field of the Register transformation.
- To create a dataset with a security predicate from a recipe, use the Security Predicate field of the Output node.
- To create a dataset with a security predicate from an external data file, define the predicate in the **rowLevelSecurityFilter** field in the metadata file associated with the external data file during upload.

- **[Row-Level Security Example based on Record Ownership](https://help.salesforce.com/s/articleView?id=analytics.bi_security_rowlevel_example_recordownership.htm&release=264.0.0&type=5)**  
    Let’s look at an example where you create a dataset based on a CSV file and then implement row-level security based on record ownership. In this example, you will create a dataset that contains sales targets for account owners. To restrict access on each record in the dataset, you will create a security policy where each user can view only sales targets for accounts that they own. This process requires multiple steps that are described in the sections that follow.
- **[Row-Level Security Example based on Opportunity Teams](https://help.salesforce.com/s/articleView?id=analytics.bi_security_rowlevel_example_teammembership.htm&release=264.0.0&type=5)**  
    Let’s look at an example where you create a dataset based on Salesforce data and then implement row-level security based on an opportunity team. In this example, you will create a dataset that contains only opportunities associated with an opportunity team. To restrict access on each record in the dataset, you will create a security policy where only opportunity members can view their opportunity. This process requires multiple steps that are described in the sections that follow.
- **[Row-Level Security Example based on Role Hierarchy and Record Ownership](https://help.salesforce.com/s/articleView?id=analytics.bi_security_rowlevel_example_rolehierarchy.htm&release=264.0.0&type=5)**  
    Let’s look at an example where you create a dataset based on Salesforce data and then implement row-level security based on the Salesforce role hierarchy and record ownership. In this example, you will create a dataset that contains all opportunities. To restrict access on each record in the dataset, you will create a security policy where each user can view only opportunities that they own or that are owned by their subordinates based on the Salesforce role hierarchy. This process requires multiple steps that are described in the sections that follow.
- **[Row-Level Security Example based on Territory Hierarchy and Record Ownership](https://help.salesforce.com/s/articleView?id=analytics.bi_security_rowlevel_example_territoryhierarchy.htm&release=264.0.0&type=5)**  
    If your territory hierarchy is specified with Territory Hierarchy 2.0, you can create a dataset to implement row-level security based on the territory hierarchy and record ownership. This example shows how you do this with a dataset for opportunities.
- **[Predicate Expression Syntax for Datasets](https://help.salesforce.com/s/articleView?id=analytics.bi_security_datasets_predicate_syntax.htm&release=264.0.0&type=5)**  
    You must use valid syntax when defining the predicate expression.
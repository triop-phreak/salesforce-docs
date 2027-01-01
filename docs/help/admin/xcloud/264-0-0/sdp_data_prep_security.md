---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06c9bf7d04dde3c67c4f1ac99d18756c60a414031a291ccba7b1e107c19fa01d
title: Data Prep Access Based on Your User Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sdp_data_prep_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sdp_data_prep_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 71d0d3ef51049d6c39944ab524ced52135cb4e9bd18d98ba2778d33af4579c6f
description: "Not all Data Prep users in Salesforce Data Pipelines need access to all data prep features. For example, a business analyst doesn’t need to change dataset security to grant themselves and others access to more data. To support advanced and limited Data Prep user types, Salesforce Data Pipelines comes with two user permissions: Edit Analytics Dataflows and Edit Dataset Recipes."
products:
  - Cross Cloud
release: "264"
---
# Data Prep Access Based on Your User Type

Not all Data Prep users in Salesforce Data Pipelines need access to all data prep features. For example, a business analyst doesn’t need to change dataset security to grant themselves and others access to more data. To support advanced and limited Data Prep user types, Salesforce Data Pipelines comes with two user permissions: Edit Analytics Dataflows and Edit Dataset Recipes.

To have full access to data prep features, you must be assigned the Edit Analytics Dataflows user permission. Among other things, it enables you to change dataset security on datasets, allowing you to grant yourself and other users access to more Salesforce data in datasets.

If you’re assigned the Edit Dataset Recipes user permission, you have limited access, including:

- When you create a recipe, you can’t use datasets with security predicates as a source for the recipe.
- To prevent you from granting yourself access to rows that you currently don't have permission to see, you can’t add or change security predicates on target datasets.
- You can’t create, edit, run, or schedule recipes that have target datasets defined with security predicates.
- To prevent you from seeing data that you don’t have access to view, you can’t view connected objects on the Data tab or preview them as sources in a recipe.

To understand all differences between the user permissions, check out this table.

  
| Action | Edit Dataset Recipes | Edit Analytics Dataflows |
| --- | --- | --- |
| View, create, edit, and delete local connections. Creating a local connection includes adding connected objects. Editing a local connection includes changing the connected objects, moving objects between local connections, and filtering rows from connected objects. |   | X |
| View, create, edit, and delete output connections. To create an output connection, the org admin must enable the output connection in setup, and you need the Edit Analytics Dataflows and Add Remote Connections user permissions. |   | X |
| Run, schedule, unschedule, and set notifications for data syncs. You can also change the schedule and disconnect an object from a data sync. |   |   |
| Add a local or remote connected object as a source to a recipe. |   | X |
| Write recipe results to a CSV. | X | X |
| Write recipe results to multiple output nodes |   | X |
| Write recipe results to an output connection. You must create the output connection before you can select it in an output node of a recipe. |   | X |
| Sync out—exports local Salesforce data from a connected object to a remote connection. To sync out data, the org admin must enable the output connection in setup, and you need the Edit Analytics Dataflows and Add Remote Connections user permissions. |   | X |
| Preview recipe data from a remote input or output connection in Data Prep. |   | X |
| Add, change, and remove security predicates for datasets that contain Salesforce data. |   | X |
| View, create, edit, delete, run, schedule, unschedule, and set notifications for a dataflow. |   | X |
| View, create, and delete a recipe. | X | X |
| Edit, run, schedule, unschedule, and set notifications for a recipe that writes to a dataset without a security predicate. | X | X |
| Edit, run, schedule, unschedule, and set notifications for a recipe that writes to a dataset with a security predicate. |   | X |
| Monitor a dataflow or recipe job. Download the dataflow error log for the job. If you don’t own the dataflow, you also need the View All Data profile permission to download the error log. |   | X |
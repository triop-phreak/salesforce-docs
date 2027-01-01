---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e5ac63fd4f044abc9c7022394e9b528338e0ec27dbc9337b4e83121327e6332
title: Manage Access to Semantic Models in Tableau Semantics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/c360_a_sl_data_models_access_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_access_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ae61a24c4829e9d55d9ca81ab03f02a292ea9a1ae03e1a73bc886b1dd2dfc9c
description: Control who can view or edit your semantic models by sharing them with specific users or your entire org. Semantic models are private by default, but you can manage access through the Share option and assign access roles, such as Viewer or Editor.
products:
  - Data 360
release: "264"
---
# Manage Access to Semantic Models in Tableau Semantics

Control who can view or edit your semantic models by sharing them with specific users or your entire org. Semantic models are private by default, but you can manage access through the Share option and assign access roles, such as Viewer or Editor.

There are three access roles available for semantic models:

- Viewer: Users can open the model and interact with it but can't make any changes.
- Editor: Users have permission to modify the model.
- Owner: The user who originally created the semantic model has full control. Owners can edit the model and manage access by sharing it with other users. While you can assign the Viewer or Editor access role to others, ownership can't be transferred.

You can share a semantic model with any user in the org, but it is visible only to users who have access to the dataspace where the model resides. These users must also have the appropriate permissions to view semantic models, including the object-level semantic model permission.

Sharing a model doesn’t override a user’s existing permissions. For example, if a user doesn’t have permission to edit semantic models, they won’t be able to edit the shared model even if you assign them the Editor role. Similarly, if a user has global edit permissions but you assign them the Viewer role for your model, they can only view it.

If users don’t have access to the underlying data, they can open the model to view or extend, but not edit.

The only exception applies to users with Modify All or View All permissions, typically admins. These users can open the model and access its full metadata, including restricted objects. They may also share the semantic model if they have the Modify All Records permission, even if they aren’t the owner. However, they can still encounter query failures when attempting to preview or test the model with fields or entities they don’t have access to.

- **[Share Semantic Model in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_share.htm&release=264.0.0&type=5)**  
    Share and grant other users access to a semantic model in Tableau Semantics. You can share a model with individual users, or you can set general access to make the model available to all users in your org.
- **[Remove Access to Semantic Model in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_remove_access.htm&release=264.0.0&type=5)**  
    Remove access to a semantic model so that users can no longer view or edit that model in Tableau Semantics. You can remove access for individual users, and you can restrict the general access for the model so that only users who are individually added can access it.
- **[Copy a Link to a Semantic Model in Tableau Semantics](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_copy_link.htm&release=264.0.0&type=5)**  
    Get a link to a semantic model and share it with the users who have access to view or edit the model.
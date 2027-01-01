---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5d378d4b02cff727625a94fa60d7df239f8a9bfe55944991bc9acc8c5c56198
title: Authorizing Access to Order Management Resources
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_authorizing_access_to_order_management_resources_241011.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_authorizing_access_to_order_management_resources_241011.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 891121b4530d8c2396a8d9a87e99a6a8eaa5ba2447b2e252bd2b0ea13eae36a1
description: You can manage access to a resource for a specific user. For example, you can hide the Scope field on an Orchestration Plan Definition object type for a user profile. The Scope field is then be hidden on all Orchestration Plan Definition objects for that user profile.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Authorizing Access to Order Management Resources

You can manage access to a resource for a specific user. For example, you can hide the Scope field on an Orchestration Plan Definition object type for a user profile. The Scope field is then be hidden on all Orchestration Plan Definition objects for that user profile.

Field level security covers parameters at the Object level. For example, security settings are managed on individual attributes for Object Type. Permissions are calculated for Objects when a user accesses Order Management Plus.

With the authorization feature, you can:

- Set permissions for objects and object types for a user profile.
- Set permissions for attributes for a user profile.
- Set wildcard permissions for a resource for a user profile.

The UI service provides a REST API and user interface to manage Object Type and Attribute permissions.

The Order Management Plus metadata export-import tool enables you to import or export permissions for objects, object types and attributes in the form of yaml files to and from the database.

The following figure shows the type of permissions supported:

![Permissions inheritance schema diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_permissions_schema.png)

- **[Set Object Security in Order Management Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_object_security_in_order_management_plus_241029.htm&release=264.0.0&type=5)**  
    You can set object security in the Users and Profiles section of the Vlocity OM Plus Administration panel.
- **[Set Attribute Security in Order Management Plus](https://help.salesforce.com/s/articleView?id=ind.comms_t_set_attribute_security_in_order_management_plus_241081.htm&release=264.0.0&type=5)**  
    You can set attribute security in the Users and Profiles section of the Vlocity OM Plus Administration panel.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41747d5ef929699bb89a82918143a6b7a20dd0915ca825f41230c2b27f8ab1d2
title: Set Object Security in Order Management Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_object_security_in_order_management_plus_241029.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_object_security_in_order_management_plus_241029.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36173db3a941571f5cd2ade5ef6d940c780dd1312af4a94be2904525cebae697
description: You can set object security in the Users and Profiles section of the Vlocity OM Plus Administration panel.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Object Security in Order Management Plus

You can set object security in the Users and Profiles section of the Vlocity OM Plus Administration panel.

For information about Authorizing access to OM resources in general, see [Authorizing Access to Order Management Resources](https://help.salesforce.com/s/articleView?id=ind.comms_t_authorizing_access_to_order_management_resources_241011.htm&release=264.0.0&type=5 "You can manage access to a resource for a specific user. For example, you can hide the Scope field on an Orchestration Plan Definition object type for a user profile. The Scope field is then be hidden on all Orchestration Plan Definition objects for that user profile.")

1. Click +, then click Vlocity OM Plus Administration. The Home page appears.
2. Click Users and User Profiles. The Users and user profiles page appears.
3. Click a user profile under the Name column. or click the + Create Here button to create a user profile, then click Save. The profile page for that users appears.
4. From the **Object Type Permissions** tab, click an object under the Object Type Name column. The Parameters tab appears.
5. Click an attribute under the Name column. The permissions page for the selected attribute appears.
6. Click the check boxes to set permissions field-level security:
    
    - Hidden: Resource must be hidden. You can grant visibility for a field or attribute.
    - Readonly: Resource must be readonly. You can grant readonly or edit permission for a field or attribute.
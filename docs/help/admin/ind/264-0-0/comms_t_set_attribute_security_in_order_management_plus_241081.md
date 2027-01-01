---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4ca9e637172fa7abc63b9daab9461877197d8fdae3e40f1c72abbca894c5810
title: Set Attribute Security in Order Management Plus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_set_attribute_security_in_order_management_plus_241081.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_set_attribute_security_in_order_management_plus_241081.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8625222162c2ae291b17b71a2f7326c6f68ecf3d08d5e11573036b49f753fdc
description: You can set attribute security in the Users and Profiles section of the Vlocity OM Plus Administration panel.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Attribute Security in Order Management Plus

You can set attribute security in the Users and Profiles section of the Vlocity OM Plus Administration panel.

For information about Authorizing access to OM resources in general, see [Authorizing Access to Order Management Resources](https://help.salesforce.com/s/articleView?id=ind.comms_t_authorizing_access_to_order_management_resources_241011.htm&release=264.0.0&type=5 "You can manage access to a resource for a specific user. For example, you can hide the Scope field on an Orchestration Plan Definition object type for a user profile. The Scope field is then be hidden on all Orchestration Plan Definition objects for that user profile.")

1. Click +, then click Vlocity OM Plus Administration. The Home page appears.
    
    ![The Vlocity OM Plus Administration page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_loki_home.png)
2. Click Users and User Profiles. The Users and user profiles page appears.
    
    ![Users and user profiles page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_loki_user.png)
3. Click a user profile under the Name column. or click the + Create Here button to create a user profile, then click Save. The profile page for that users appears.
    
    ![Object Type Permissions edit page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-order_management-264-0-0-production-enus/291facef-18bc-45c3-84e7-31c65fd3af1f/order_management/images/om_loki_objecttypepermissions.png)
    
    The Permissions section contains a list of user profiles with hidden or readonly permissions for the current attribute.
4. Click the check boxes to set permissions field-level security:
    
    - Hidden: Resource must be hidden. You can grant visibility for a field or attribute.
    - Readonly: Resource must be readonly. You can grant readonly or edit permission for a field or attribute.
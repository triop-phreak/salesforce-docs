---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa0a0ef5a5d57c321beb3032727f31dad29be2ef847d673e3e7fe47ce31c968f
title: Role-Based Permissions for Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a423430134f2cacf0991715ecc21b9051e38b7e434caae3fb87ec2ea99c0620
description: Admins provide access to features based on the user's role in the company. For Global Promotions Management, admins have to provide themselves, marketing managers, system integrators, and Experience Cloud site users the permissions that they require to work with promotions. Depending on the user’s role, determine which permission sets are assigned to users.
products:
  - Marketing
release: "264"
---
# Role-Based Permissions for Global Promotions Management

Admins provide access to features based on the user's role in the company. For Global Promotions Management, admins have to provide themselves, marketing managers, system integrators, and Experience Cloud site users the permissions that they require to work with promotions. Depending on the user’s role, determine which permission sets are assigned to users.

- **[Assign Permissions to System Admins for Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permission_sets_admin.htm&release=264.0.0&type=5)**  
    Assign admins the permission sets they require to extend the mappings of the context definition that comes with Global Promotions Management.
- **[Assign Permissions to Marketing Managers for Global Promotions Management](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permission_sets_user.htm&release=264.0.0&type=5)**  
    Assign marketing managers and users who create and manage promotions the permissions that they require to design and manage promotions, and configure promotion evaluation and execution.
- **[Assign Permission Sets to Integrate Global Promotions Management with External Systems](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permission_sets_integation.htm&release=264.0.0&type=5)**  
    Global Promotions Management comes with a set of Connect APIs that companies use to integrate Global Promotions Management with external systems. Provide users who execute the APIs from external systems the permission sets that they require.
- **[Assign Permissions to Other Users](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permissions_other_users.htm&release=264.0.0&type=5)**  
    Global Promotions Management has varying user roles based on company requirements. Assign users permissions to create and manage a product portfolio, configure pricing procedures, and view promotions.
- **[Permissions to Create Eligible Audience for Promotions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_permissions_audience.htm&release=264.0.0&type=5)**  
    Global Promotions Management provides the capability to decide the eligible audience for promotions. A promotion’s eligible audience can be a Data Cloud segment or members of a campaign. Marketing managers can create targeted segments or campaigns for each promotion and then select the segment or campaign as the promotion’s target audience. Provide marketing managers the permission to create segments and campaigns in the org.
- **[Set Up Record Access Assignment for Promotions](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_record_access_assignment_for_promotions.htm&release=264.0.0&type=5)**  
    Provide users who run the Eligible Promotions and Promotion Evaluation and Execution APIs access to record details. They require access to all records that the APIs return. The integration user runs these APIs when customer carts and activities are managed outside Salesforce on external systems. If your Experience Cloud sites allow customers to view and apply promotions on their carts, you must provide your customers’ Experience Cloud site user access to promotion records. And if your implementation requires users in Salesforce to run the APIs, the users also require access to promotion records.
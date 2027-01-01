---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33e4754ae2c223b53af3f81747f94ac4bacaeb77cb65f9c5b46f614e7a45b576
title: Groups and Households (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_work_with_groups.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_work_with_groups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb9ce85889260ca0e990b77d8f71806ccfeda2ad3b2ec689db3fc69bf3b63a45
description: Groups (Householding) gives you the flexibility to organize your customers in ways that are meaningful to you.
products:
  - Financial Services
release: "264"
---
# Groups and Households (Managed Package)

Groups (Householding) gives you the flexibility to organize your customers in ways that are meaningful to you.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature is available in Salesforce orgs that have installed the Financial Services Cloud managed package. This is different from the standard [Groups and Households](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_groups_and_households.htm&release=264.0.0&type=5 "Create and define groups such as households, connect individuals and organizations, and track their relationships without installing the Financial Services Cloud managed package. Guided flows manage groups, members, and relationships.") feature, which can be accessed without installing the managed package.

A group can give insight into a customer’s financial circles, such as a household with its family members and professional connections. A group can also give you a view of your customers in other contexts. For example, you can group customers by the services that you provide them, your top ten customers, customers buying a house, and customers with more than a particular AUM.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Record rollups work by updating the Household field on child object records. This update can change the Last Modified By and Last Modified Date fields. To avoid updating these fields, select **Update Records Silently** when configuring record roll up. When this setting is selected, child records are updated without updating the Last modified by and Last modified date fields.

- **[Set Up Relationship Groups (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_rel_group.htm&release=264.0.0&type=5)**  
    Set up relationship groups to let advisors add individuals to more than one group, add businesses to groups, and visualize relationships.
- **[Create Expanded Account Relationships in Group Builder (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_create_expanded_aar.htm&release=264.0.0&type=5)**  
    Create business and personal account relationship hierarchies using the enhanced Account Account Relationship object. Directly associate businesses and legal entities, such as trusts, to households and groups. View a parent company and its subsidiaries, as well as family relationships, in the enhanced Relationship Map.
- **[Configure the Group Builder Edit Window (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_customize_group_builder_edit.htm&release=264.0.0&type=5)**  
    In the Group Builder Edit window, view, create, and update the records that are part of a household group.
- **[Customize Roles for Person Accounts and Individuals (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_customize_client_roles.htm&release=264.0.0&type=5)**  
    Customize the roles that person accounts and individuals play as members of a group.
- **[Configure Reciprocal Roles (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_reciprocal_roles.htm&release=264.0.0&type=5)**  
    Within a relationship, a reciprocal role describes the role of one entity relative to another entity. For example, Client and Power of Attorney, or Proprietor and Business. We’ve provided a set of commonly used reciprocal role records. You can edit them to specify more granular roles for extended families, specific types of attorneys, or various professional affiliations.
- **[Set Up Clients, Households, and Relationships (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_set_up_clients_hhs_relationships.htm&release=264.0.0&type=5)**  
    Create records for clients, households, and their extended network of relationships so that you maintain a rich, holistic view of your book of business.

#### See Also

- [_Salesforce Help_: Activate Lightning Experience Record Pages](https://help.salesforce.com/articleView?id=lightning_app_builder_customize_lex_pages_activate.htm&language=en_US)
- [Record Rollups (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_record_rollups.htm&release=264.0.0&type=5 "Record rollups aggregate information from related records for a number of objects in Financial Services Cloud at a client- or group-level. Client-level records are aggregated by default; no setup is required. Enable group-level rollups to aggregate related records for all primary group members.")
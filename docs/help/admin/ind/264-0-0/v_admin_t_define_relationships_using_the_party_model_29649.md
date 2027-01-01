---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edc9f472f7fdecf6fc6f7c35fb58722ef28bd92654241babb7a853ab9c120a86
title: Define Relationships Using the Party Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_define_relationships_using_the_party_model_29649.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_define_relationships_using_the_party_model_29649.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee7e755264c17e6c86076dade959034f63d180d823774b106b92e85a95025d34
description: You can use the Party Model to define many-to-many relationships among Contact, Account, and Household objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Define Relationships Using the Party Model

You can use the Party Model to define many-to-many relationships among Contact, Account, and Household objects.

1. Generate Party\_\_c records.
    
    Before you can use the Party Model to define many-to-many relationships, you must ensure that objects that can be part of the Party Model have corresponding Party\_\_c records. Although you don't typically work with these records directly, behind the scenes, Vlocity uses the PartyId\_\_c values of Contacts, Accounts, and Households instead of the Id values to define relationships.
    
    - Enable the Party Model trigger, which generates a Party\_\_c record every time a new Contact, Account, or Household is created. See Configure the Party Model Custom Setting.
    - If Contact, Account, and Household objects were created while the Party Model trigger was disabled, run a batch job to generate the missing Party\_\_c records. See Rebuild the Relationship Graph Party Records.
2. Create Party Relationship Types. These are relationship templates.
    
    - Open the App Launcher and then select **Vlocity Party Relationship Types**.
    - Click **New**. The New Vlocity Party Relationship Type dialog appears.
    - Enter values for the settings. See Party Relationship Type Settings.
    - Click **Save**, or click **Save and New** to create another Party Relationship Type.
3. Use Party Relationship Types to create Party Relationships.
    
    - Open the App Launcher in and then select **Party Relationships**.
    - Click **New**. The New Party Relationship dialog appears.
    - Enter values for the settings. See Party Relationship Settings.
    - Click **Save**, or click **Save and New** to create another Party Relationship.

- **[Rebuild the Relationship Graph Party Records](https://help.salesforce.com/s/articleView?id=ind.v_admin_rebuild_the_relationship_graph_party_records.htm&release=264.0.0&type=5)**  
    A customer that installs the Vlocity applications package in an existing org must run the Vlocity party maintenance job to create Party records for each account and contact that already exists. When it creates the Party records, the party maintenance job also updates each account or contact to identify it as the party it created.
- **[Party Relationship Type Settings](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_party_relationship_type_settings_29769.htm&release=264.0.0&type=5)**  
    Party Relationship Types are templates for Party Relationships. You must define the objects in the relationship and the role for each object.
- **[Party Relationship Settings](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_party_relationship_settings_29856.htm&release=264.0.0&type=5)**  
    You must define the characteristics of a specific relationship, including the Ids of the related object records, their roles, and a value representing the strength of the relationship.
- **[Configure the Strength Field for Party Relationships](https://help.salesforce.com/s/articleView?id=ind.v_admin_t_configure_the_strength_field_for_party_relationships_30006.htm&release=264.0.0&type=5)**  
    The Strength\_\_c field of PartyRelationship\_\_c objects is important for radial graphs and Sankey diagrams. However, by default it's hidden on the Party Relationships tab and configured as a two-digit integer. You can display and reconfigure the Strength\_\_c field.
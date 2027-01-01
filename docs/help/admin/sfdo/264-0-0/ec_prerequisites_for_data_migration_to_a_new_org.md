---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59dc923ef129cbfe948dbc35d216c6c774b19574f62166525faf83c0df067b3d
title: Prerequisites for Data Migration to a New Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_prerequisites_for_data_migration_to_a_new_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_prerequisites_for_data_migration_to_a_new_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db1c2f12e818469189eaa769590da4120c99e9cbf72f13dcecd4ee4ef3e411c6
description: Turn on features, set up permissions, and create the records and custom fields required for data migration to Education Cloud in a new org.
products:
  - Education
release: "264"
---
# Prerequisites for Data Migration to a New Org

Turn on features, set up permissions, and create the records and custom fields required for data migration to Education Cloud in a new org.

- **[Set Up Your Source Org](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_source_org.htm&release=264.0.0&type=5)**  
    Turn on features and set up permissions to prepare your source org for data migration.
- **[Set Up Your Target Org](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_target_org.htm&release=264.0.0&type=5)**  
    Turn on features and set up permissions to prepare your new org with Education Cloud for data migration.
- **[Add Custom Fields on Education Cloud Objects](https://help.salesforce.com/s/articleView?id=sfdo.ec_add_custom_fields_on_education_cloud_objects_neworg.htm&release=264.0.0&type=5)**  
    Ensure that the required custom fields are available on the case participant and care plan objects in Education Cloud. If they aren't available, add the missing fields manually.
- **[Set Up Duplicate Rules in Your Target Org](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_duplicate_rules_in_your_target_org.htm&release=264.0.0&type=5)**  
    Create rules to remove duplicate records on the account, contact, and lead objects in your target (Education Cloud) org.
- **[Add Picklist Values to Education Cloud Fields](https://help.salesforce.com/s/articleView?id=sfdo.ec_add_picklist_values_to_education_cloud_fields_neworg.htm&release=264.0.0&type=5)**  
    Ensure that the picklist values in the source fields are available in the target (Education Cloud) fields. If the picklist values aren't available, add the missing values manually.
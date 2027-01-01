---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 78c78397f9d8c1a0bc05c2cff368ad2efe7823226715f38b8c68538addf734e7
title: Prerequisites for Data Migration Within Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_prerequisites_for_data_migration_within_your_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_prerequisites_for_data_migration_within_your_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75fa31939490a8fdc7515090f426f415419a1db16f6d22c79bd6b353387732de
description: Turn on features, set up permissions, and create the records and custom fields required for data migration to Education Cloud within your org.
products:
  - Education
release: "264"
---
# Prerequisites for Data Migration Within Your Org

Turn on features, set up permissions, and create the records and custom fields required for data migration to Education Cloud within your org.

- **[Set Up Your Org](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_org.htm&release=264.0.0&type=5)**  
    Turn on features and set up permissions to prepare your org for data migration to Education Cloud.
- **[Add Custom Fields on Education Cloud Objects](https://help.salesforce.com/s/articleView?id=sfdo.ec_add_custom_fields_on_education_cloud_objects.htm&release=264.0.0&type=5)**  
    Ensure that the required custom fields are available on the case participant, care plan, and service appointment objects in Education Cloud. If they aren't available, add the missing fields manually.
- **[Modify Data Processing Engine Definitions](https://help.salesforce.com/s/articleView?id=sfdo.ec_modify_data_processing_engine_definitions.htm&release=264.0.0&type=5)**  
    Review the Data Processing Engine definitions. If you have custom fields that must be migrated, edit the definitions to change the data transformation operations as required.
- **[Add Picklist Values to Education Cloud Fields](https://help.salesforce.com/s/articleView?id=sfdo.ec_add_picklist_values_to_education_cloud_fields.htm&release=264.0.0&type=5)**  
    Ensure that the picklist values in the source object fields are available in the target (Education Cloud) object fields. If the picklist values aren't available, add the missing values manually.
- **[Set Up Learning Objects in Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_learning_objects_in_education_cloud.htm&release=264.0.0&type=5)**  
    If a required field on a target object doesn’t have the corresponding lookup in the source object, the migration run fails. Create dummy records on such target objects to avoid failures due to unavailable lookup fields.
- **[Set Up Record Alert Category in Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_record_alert_category_in_education_cloud.htm&release=264.0.0&type=5)**  
    If you're migrating data from Student Success Hub, to use alerts in Education Cloud, create a record alert category for each record type on the alert object.
- **[Set Up Individual Application in Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_individual_application_in_education_cloud.htm&release=264.0.0&type=5)**  
    To store the preferences of an applicant during enrollment, set up the individual application object in Education Cloud.
- **[Set Up Application Record Type Configuration in Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_application_record_type_configuration_in_education_cloud.htm&release=264.0.0&type=5)**  
    To use applications with Education Cloud, configure an application record type for the individual application object.
- **[Set Up Engagement Channel Types in Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_engagement_channel_types_in_education_cloud.htm&release=264.0.0&type=5)**  
    Engagement channel types store the channels that the staff use to meet learners. If you're migrating data from Student Success Hub, to use appointments with Education Cloud, create engagement channel types.
- **[Set Up Appointment Categories in Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_appointment_categories_in_education_cloud.htm&release=264.0.0&type=5)**  
    If you're migrating from Student Success Hub, to use appointments with Education Cloud, create appointment categories.
- **[Set Up Service Territories for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_service_territories_for_education_cloud.htm&release=264.0.0&type=5)**  
    If you're migrating from Student Success Hub, to use group appointments with Education Cloud, configure service territories.
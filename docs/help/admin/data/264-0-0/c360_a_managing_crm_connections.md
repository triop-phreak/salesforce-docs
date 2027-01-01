---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 74fa87ee54fd7d023ade9a5efa8960ebc8df58b3b2b9eb37ddd2524e34567b71
title: Salesforce CRM Connection Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_managing_crm_connections.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_managing_crm_connections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a600946098856935774e49fa916ca44d5ef4ac5ec5388a6ac49fe8208ccb21a4
description: Understand how the CRM connector maps and processes data, as well as its overall behavior.
products:
  - Data 360
release: "264"
---
# Salesforce CRM Connection Considerations

Understand how the CRM connector maps and processes data, as well as its overall behavior.

- **[Data Refresh Process for Extraction](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_refresh_process_for_extraction.htm&release=264.0.0&type=5)**  
    Data refreshes have two phases: full refresh, which replaces all destination data, and incremental refresh, which updates data between full refresh runs. You can perform both full and incremental refresh on demand. Learn about the different refresh scenarios, and the special behavior of ContentVersion and Knowledge\_kav objects.
- **[Mapping for DateTime, Date, and Boolean Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_mapping_for_datetime_date_and_boolean_objects.htm&release=264.0.0&type=5)**  
    The Salesforce CRM connector maps the objects DateTime, Date, and Boolean based on the object and field type.
- **[CRM Connector Streaming](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_connector_streaming.htm&release=264.0.0&type=5)**  
    Batch and stream processing handle data differently. Batch mode checks the data once at scheduled intervals of 10-15 minutes, and then processes and stores it in a Data Lake Object (DLO) that you can access. Streaming mode processes data with minimal latency, and reflects changes as soon as they're made in the org.
- **[Object Support for CRM Data Streams](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_unsupported_objects_types.htm&release=264.0.0&type=5)**  
    When you create a Salesforce CRM data stream, the CRM connector doesn’t support the ingestion of all objects or object types from the connected CRM orgs. Use only supported objects and object types for your data stream.
- **[Mapping Org IDs](https://help.salesforce.com/s/articleView?id=data.c360_a_mapping_org_ids.htm&release=264.0.0&type=5)**  
    The internal organization ID is commonly referred to as the Salesforce.com Organization ID or simply the Org ID. It’s a reference ID to the business unit or other internal organization that owns the data record and is a standard audit field for every standard DMO. However, this reference ID value is not populated by the CRM connector.
- **[CRM Connector Language Behavior](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_connector_language_behavior.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when using the CRM connector.
- **[Use an Alias for a Salesforce CRM Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_alias.htm&release=264.0.0&type=5)**  
    As of July ‘24, an alias is required when setting up a Salesforce CRM connection. Existing connections aren't assigned an alias. The names of the data stream and data lake object are derived from the alias.
- **[CRM Connections in a Sandbox](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_connections_in_a_sandbox.htm&release=264.0.0&type=5)**  
    Connect your Salesforce org to a sandbox to ensure the safety and integrity of your production environment. When you set up CRM connections from your Salesforce org to a sandbox org, the connections are copied from the production org to the sandbox org.
- **[Sales and Service Bundle Data Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_sales_service_bundle_data_mappings.htm&release=264.0.0&type=5)**  
    Use the Sales Cloud and Service Cloud datasets to manage leads, track progress, and automate sales processes. Sales Cloud data is extracted from Salesforce standard objects, such as Account, Contact, and Lead. The Service Cloud dataset lets you engage your customers at the right time as they go through the support process. These data mappings relate to the Sales Cloud and Service Cloud bundles available for the Salesforce CRM connector.
- **[Loyalty Management Bundle Data Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_mappings_loyalty_management.htm&release=264.0.0&type=5)**  
    The Loyalty Management data lets you track and manage reward and recognition programs. Loyalty Management is a Salesforce Industry Cloud application. The data is available from Salesforce Platform objects, including Loyalty Program, Loyalty Tier, and Member Benefits. These data mappings relate to the Loyalty Management bundle available in Data 360. You can add more mappings by the bundle, and customize the data mappings. The Loyalty Management bundle is accessible only when object permissions have been set for your Loyalty Management objects.
- **[Salesforce Commerce Data Bundle Mappings](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_mappings_commerce_cloud.htm&release=264.0.0&type=5)**  
    Salesforce Commerce standard bundles include Business-to-Business (B2B) Commerce, Direct-to-Consumer (D2C) Commerce, and Salesforce Order Management bundles. These bundles map the data source objects to the data model objects (DMO) and establish DMO relationships that enhance segmentation results.
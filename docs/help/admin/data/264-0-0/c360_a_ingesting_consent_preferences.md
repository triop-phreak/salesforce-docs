---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05e21d03de18b917efe45f10241272d35b72a768957ee1d71a4413b0c72b0b22
title: Ingesting Consent Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ingesting_consent_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ingesting_consent_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 434e2d06f2137acb3e01b2607d5e2ea849c311bac75011c9bca2bb8068b85f4c
description: Ingest consent preferences from wherever you’re storing them using connectors. Common storage locations include data extensions (Marketing Cloud Engagement Connector), Sales or Service Cloud standard or custom objects (Salesforce CRM Connector), or external sources (Cloud Storage Connector).
products:
  - Data 360
release: "264"
---
# Ingesting Consent Preferences

Ingest consent preferences from wherever you’re storing them using connectors. Common storage locations include data extensions (Marketing Cloud Engagement Connector), Sales or Service Cloud standard or custom objects (Salesforce CRM Connector), or external sources (Cloud Storage Connector).

We recommend that consent preferences be mapped to objects from the [Privacy Data Model](https://help.salesforce.com/s/articleView?id=data.c360_a_privacy_data_model.htm&type=5&language=en_US), but they can be mapped to custom objects as well.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note When using the Engagement Connector, only subscribers with Active status are ingested into Data 360.

For example, Northern Trail Outfitters ingests an Engagement Data Extension that includes Communication Subscription Consent and Engagement Channel Type Consent. These objects allow Northern Trail Outfitters to determine which engagement channels and communication subscription topics they can use to contact their customers. When creating the Data Stream for this Data Extension, Northern Trail Outfitters maps the Consent Preferences object to Data Model Objects (DMOs) from the Privacy Data Model.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip Map the relevant contact point objects for your consent objects. For Northern Trail Outfitters, they mapped Contact Point Email since Communication Subscription Consent and Engagement Channel Type Consent both contain email data. Northern Trail Outfitters also mapped the Party Identification object to create the required relationship with the Individual object.

![NTO mapping MC Consent example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/MCConsentPreferencesexample_NTO.png)

#### See Also

- [_Salesforce Help_: Marketing Cloud Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_marketing_cloud_data_sources.htm&release=264.0.0&type=5 "Connect Marketing Cloud Engagement to Data 360 using a starter data bundle or data extension.")
- [_Salesforce Help_: Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector.htm&release=264.0.0&type=5 "A standard Salesforce CRM connection establishes a connection between Data 360 and a Salesforce org, allowing Data 360 to ingest data from the connected org. Data 360 ingests data and sends back only data actions. This type of connection doesn’t share any data back to the connected org.")
- [_Salesforce Help_: Unify Individuals or Accounts Based on Party Identifier](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_partyidentifier.htm&release=264.0.0&type=5 "Party identifier refers to the exact match of the Identification Number, Identification Name, and Party Identification Type fields in the Party Identification object. This type of match is useful for matching unique identifiers, such as government ID, first-party cookies, external MDM systems, and vendor-specific IDs.")
- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")
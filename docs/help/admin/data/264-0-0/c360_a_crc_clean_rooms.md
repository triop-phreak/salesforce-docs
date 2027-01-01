---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e82bcc0bce11d4bece2bea53410f66db9f233eaeb74e95acf200a294082901a
title: Clean Rooms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_clean_rooms.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_clean_rooms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02d71d49fd34b627ea99665e703a203b838cf061c2040a24d27dd677761bae3d
description: Use a clean room to collaborate securely on audience data with other parties without exposing raw data or compromising confidentiality. Providers can use their data to help companies find appropriate audiences for their products and services. Consumers can use the insights to refine their targeting strategies. Use case templates enforce rules around input data, supported queries, and privacy regulations.
products:
  - Data 360
release: "264"
---
# Clean Rooms

Use a clean room to collaborate securely on audience data with other parties without exposing raw data or compromising confidentiality. Providers can use their data to help companies find appropriate audiences for their products and services. Consumers can use the insights to refine their targeting strategies. Use case templates enforce rules around input data, supported queries, and privacy regulations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Creating and distributing AppExchange clean room packages: <strong>Developer</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Managing collaborations and accepting invitations: <strong>Enterprise</strong> Edition (home org)</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note This feature isn't available in Government Cloud.

- **[Billing Considerations for Clean Rooms](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_billing_considerations_for_clean_rooms.htm&release=264.0.0&type=5)**  
    Clean rooms uses Data 360 to ingest data securely into a clean room collaboration. Use of Clean rooms impacts the consumption of credits in these usage types.
- **[Data 360 Clean Room Collaboration Process Overview](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_how_clean_room_works.htm&release=264.0.0&type=5)**  
    In a clean room collaboration, you and another party can run permitted queries on each other's data while keeping raw records private. The provider specifies which data to share, under what terms, using a collaboration template. Data 360 enforces appropriate privacy and security measures, and gives both parties full visibility into how their metadata is accessed and queried.
- **[Clean Rooms Privacy and Security](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_privacy_security_features.htm&release=264.0.0&type=5)**  
    Data Cloud clean rooms use robust privacy and security measures to keep your data secure. To collaborate, both parties must agree to the terms and conditions. All sensitive data must be encrypted with the SHA256 hashing algorithm before it enters the clean room. Hashing helps protect user identities and reduces risks if the data environment were ever compromised.
- **[Clean Room Collaboration Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_use_case_templates.htm&release=264.0.0&type=5)**  
    A collaboration template contains details about the required metadata attributes and the terms of the collaboration. Providers can create custom collaboration templates that support multiple use cases. If you’re a provider using Data 360 clean rooms, you can also use Salesforce-provided templates.
- **[Prepare Your Data for a Clean Room](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_prepare_data.htm&release=264.0.0&type=5)**  
    To share segments in a clean room, complete these steps to prepare your data. Preparation includes required steps such as ingesting the data, mapping the data lake object (DLO) to a data model object (DMO), hashing fields to protect personal information, and creating segments. You can share segments only in a clean room.
- **[Make Segment Names Available in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_make_segment_name_available.htm&release=264.0.0&type=5)**  
    Segment names are stored in the Salesforce Platform. To include them in your clean room query results, make them available in Data 360 by connecting to the Market Segment data by using the CRM Connector. If you don't ingest segment names into Data 360, your query reports only contain the segment IDs.
- **[Clean Room Providers](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_providers.htm&release=264.0.0&type=5)**  
    Providers are publishers or companies that own a platform and can offer access to data or advertising space to other companies. Data 360 Clean Rooms enable providers to collaborate using Salesforce Data 360 clean rooms or AWS Clean Rooms.
- **[Clean Room Consumers](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_consumers.htm&release=264.0.0&type=5)**  
    Consumers are advertisers seeking insights from providers’ data to find appropriate audiences for their products. To initiate a clean room collaboration, deploy a clean room package from AppExchange, or allowlist a provider. If you allowlist a provider, you don’t need the clean room package to initiate a clean room collaboration. Use the Salesforce-provided collaboration template to initiate the collaboration.
- **[Queries in Clean Rooms](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_queries_in_clean_rooms.htm&release=264.0.0&type=5)**  
    Run queries in a clean room to compare your data with a collaborator's data and gain insights, without exposing raw records.
- **[Map Data for a Clean Room Use Case](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_map_data_for_a_usecase.htm&release=264.0.0&type=5)**  
    Create a mapped template to save data mappings for a specific use case. Create a template before you create a clean room collaboration. You can also map data when you create a collaboration or accept a collaboration invitation.
- **[Collaborate in a Clean Room](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_collaborate_in_clean_room.htm&release=264.0.0&type=5)**  
    Set up a query in a Data 360 clean room collaboration to compare a consumer segment with the provider's data, without exposing raw records. Run a query manually for an immediate output, or schedule it to run each time the segment publishes.
- **[Clean Room Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_clean_room_activation.htm&release=264.0.0&type=5)**  
    The clean room activation use case is a privacy-first way to activate first-party data in a provider's advertising platform. Data 360 matches the data in the clean room, then delivers the shared audience list directly to the provider's Amazon S3 bucket. The provider activates it from there, in the demand-side platform (DSP) or media system they already use, without building a new integration.
- **[Identity Boost](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_identity_boost.htm&release=264.0.0&type=5)**  
    Use identity boost to collaborate with identity providers in a clean room and enrich your first-party data with missing contact points. Use the enriched data in your activations to improve match rates.
- **[Validating Clean Rooms in a Sandbox Org](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_sandbox.htm&release=264.0.0&type=5)**  
    To verify query results, test your clean room packages, configurations, and data mappings in a Developer or Developer Pro Data 360 sandbox. When the query run yields expected results, deploy the mapped templates from a sandbox org to a production org.

#### See Also

- [_Trailhead_: Data 360 Clean Rooms Quick Look](https://trailhead.salesforce.com/content/learn/modules/data-360-clean-rooms-quick-look)
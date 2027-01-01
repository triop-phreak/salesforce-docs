---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 862faa764c2c8c78b153661340d30e67d15009a340ae1a8fa4430d3a25cfbea5
title: Clean Room Consumers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_consumers.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_consumers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e434f9f332203ae7b22944d30c94364c98f09aaae75f633cbb9131d0cf1d5406
description: Consumers are advertisers seeking insights from providers’ data to find appropriate audiences for their products. To initiate a clean room collaboration, deploy a clean room package from AppExchange, or allowlist a provider. If you allowlist a provider, you don’t need the clean room package to initiate a clean room collaboration. Use the Salesforce-provided collaboration template to initiate the collaboration.
products:
  - Data 360
release: "264"
---
# Clean Room Consumers

Consumers are advertisers seeking insights from providers’ data to find appropriate audiences for their products. To initiate a clean room collaboration, deploy a clean room package from AppExchange, or allowlist a provider. If you allowlist a provider, you don’t need the clean room package to initiate a clean room collaboration. Use the Salesforce-provided collaboration template to initiate the collaboration.

In an Enterprise Edition home org, [create a collaboration](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_create_collaboration.htm&release=264.0.0&type=5 "To initiate a collaboration in a Data 360 clean room, you first create a collaboration. You can use an existing collaboration template to map your data or create one. When you save the collaboration, an invite is sent to the provider.") to invite a provider. When you save a collaboration, the provider automatically receives an invitation to the collaboration. After the provider accepts the invitation, run permitted queries on the combined dataset. A DMO stores the query results. You can’t receive or accept collaboration invitations in Developer Edition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Allowlisting isn’t available if your provider uses AWS Clean Rooms. An AWS collaboration always starts with a clean room package, so deploy the package from AppExchange instead.

## Collaborate with an AWS Clean Rooms Provider

If your provider uses AWS Clean Rooms instead of Data 360, you still manage your entire side of the collaboration in Data 360. The differences are on the provider’s side. See [Collaborating with an AWS Clean Rooms Provider](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_collaborate_with_aws_provider.htm&release=264.0.0&type=5 "As a consumer using Data 360 clean rooms, you can initiate collaborations with a provider who uses AWS Clean Rooms. AWS-based providers use Data 360 once to create and publish the clean room package, then complete every other action in AWS Clean Rooms. Consumers manage their side of the collaboration entirely in Data 360.").

- **[Deploy a Clean Room from an AppExchange Package](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_deploy_cr_from_appexchange.htm&release=264.0.0&type=5)**  
    To initiate a collaboration with a provider, install a clean room package from AppExchange and deploy it in Data 360 .
- **[Allowlist a Clean Room Provider](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_allowlist_clean_room_provider.htm&release=264.0.0&type=5)**  
    To collaborate directly with a trusted peer, add them to your Data 360 org allowlist. In a peer-to-peer clean room collaboration, you don't need a clean room package to create a clean room collaboration with them.
- **[Create a Clean Room Collaboration and Invite a Provider](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_create_collaboration.htm&release=264.0.0&type=5)**  
    To initiate a collaboration in a Data 360 clean room, you first create a collaboration. You can use an existing collaboration template to map your data or create one. When you save the collaboration, an invite is sent to the provider.
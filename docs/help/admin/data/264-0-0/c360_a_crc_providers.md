---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3cd10ed723caccc3e3bafa9b253ebfe5616158fd3ab9f7796961915af8815ce
title: Clean Room Providers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_providers.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_providers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90b77b507402065e4ac264c00d06ecf2a9d593aaad60b22867257c2bfa2c42fd
description: Providers are publishers or companies that own a platform and can offer access to data or advertising space to other companies. Data 360 Clean Rooms enable providers to collaborate using Salesforce Data 360 clean rooms or AWS Clean Rooms.
products:
  - Data 360
release: "264"
---
# Clean Room Providers

Providers are publishers or companies that own a platform and can offer access to data or advertising space to other companies. Data 360 Clean Rooms enable providers to collaborate using Salesforce Data 360 clean rooms or AWS Clean Rooms.

- If you’re a provider who uses Data 360 clean rooms, use Salesforce-provided collaboration templates or custom collaboration templates to offer use cases to consumers.
- If you’re a provider who uses AWS Clean Rooms, use a Developer Edition packaging org to create custom collaboration templates supporting the use cases you want to offer. See [AWS Clean Rooms Providers](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_providers.htm&release=264.0.0&type=5).

Providers can offer use cases in multiple ways.

- To offer clean room use cases that are publicly discoverable by potential collaborators, [create and publish your clean room packages on AppExchange](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_offer_usecase_on_appexchange.htm&release=264.0.0&type=5 "If you want your use case template to be publicly discoverable by potential collaborators, create a clean room package in Data 360 and then publish it on AppExchange. Only an AppExchange partner can publish a package to AppExchange. ") from a Developer Edition org. Providers using AWS Clean Rooms must use this method.
- To distribute your collaboration template to a specific collaborator as a proof of concept, create your clean room package as an unmanaged package instead. With this method, you can't offer upgraded or revised versions of the package.
- To collaborate with a specific consumer without a package, have the consumer [add your Enterprise Edition home org to their Data Cloud Org Allowlist](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_allowlist_clean_room_provider.htm&release=264.0.0&type=5 "To collaborate directly with a trusted peer, add them to your Data 360 org allowlist. In a peer-to-peer clean room collaboration, you don't need a clean room package to create a clean room collaboration with them.") and use the Salesforce-provided collaboration template.

## AWS Clean Rooms Providers

If you use AWS Clean Rooms to collaborate with a consumer using Data 360, your only action in Data 360 is to create and publish your clean room package. See [Collaborating with an AWS Clean Rooms Provider](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_collaborate_with_aws_provider.htm&release=264.0.0&type=5 "As a consumer using Data 360 clean rooms, you can initiate collaborations with a provider who uses AWS Clean Rooms. AWS-based providers use Data 360 once to create and publish the clean room package, then complete every other action in AWS Clean Rooms. Consumers manage their side of the collaboration entirely in Data 360.") for the full flow.

- **[Clean Room Packages on AppExchange](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_offer_usecase_on_appexchange.htm&release=264.0.0&type=5)**  
    If you want your use case template to be publicly discoverable by potential collaborators, create a clean room package in Data 360 and then publish it on AppExchange. Only an AppExchange partner can publish a package to AppExchange.
- **[Accept or Reject a Clean Room Invitation](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_accept_reject_invitation.htm&release=264.0.0&type=5)**  
    If you’re a provider, when you receive an invitation to a Data 360 clean room collaboration, you can accept or reject the request. If you accept, you can choose how to map your data for the collaboration.

#### See Also

- [_AWS Documentation_: Creating a Membership and Joining a Collaboration](https://docs.aws.amazon.com/clean-rooms/latest/userguide/create-membership.html)
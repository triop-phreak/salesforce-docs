---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d07d966b040804b83318a3130975c7ed31c4e1d9d4df97a7bda0d6626d3ec7e2
title: Collaboration with an AWS Clean Rooms Provider
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_collaborate_with_aws_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_collaborate_with_aws_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fc8698d51f00e746690db555bde3229a1e72b51e9ac700485bc27d119da30c9
description: As a consumer using Data 360 clean rooms, you can initiate collaborations with a provider who uses AWS Clean Rooms. AWS-based providers use Data 360 once to create and publish the clean room package, then complete every other action in AWS Clean Rooms. Consumers manage their side of the collaboration entirely in Data 360.
products:
  - Data 360
release: "264"
---
# Collaboration with an AWS Clean Rooms Provider

As a consumer using Data 360 clean rooms, you can initiate collaborations with a provider who uses AWS Clean Rooms. AWS-based providers use Data 360 once to create and publish the clean room package, then complete every other action in AWS Clean Rooms. Consumers manage their side of the collaboration entirely in Data 360.

## Requirements and Restrictions

- When the provider of a clean room collaboration is using AWS Clean Rooms, they can only support custom collaboration templates in their clean room package.
- You can't allowlist a provider if they're using AWS Clean Rooms. The AWS collaboration flow always starts with a clean room package. When you allowlist, you can collaborate without a clean room package, but this option is only applicable with a Data 360 partner.

## AWS Collaboration Process Overview

Here's the sequence of steps in a clean room collaboration with an AWS provider.

- Provider configures clean room package in Data Cloud Setup.
    - Creates a clean room package in a Developer Edition packaging org. The package contains a custom collaboration template that specifies the terms of the collaboration. See [Create a Clean Room Package](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_create_clean_room_package.htm&release=264.0.0&type=5 "Create a clean room package containing the collaboration templates for consumers to start collaborations with your company. Post it to the Data 360 Collaboration Network (DCN) so consumers can download it.").
    - Publishes the package on AppExchange. This step is the provider's last action in Data 360. After the provider publishes the package, they wait for a consumer to send them a collaboration invitation. See [Publish a Clean Room Package to AppExchange](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_publish_package_to_appexchange.htm&release=264.0.0&type=5 "After creating a clean room package in Data Cloud Setup, use data kits to package it. Then use the package manager to create a managed package and publish it on AppExchange. You can only publish managed packages on AppExchange.").
- Provider and consumer collaborate in a clean room.
    - Consumer tasks in Data 360: Deploys the package from AppExchange, creates a clean room collaboration for the use case, and sends an invitation to the provider. See [Create a Clean Room Collaboration and Invite a Provider](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_create_collaboration.htm&release=264.0.0&type=5 "To initiate a collaboration in a Data 360 clean room, you first create a collaboration. You can use an existing collaboration template to map your data or create one. When you save the collaboration, an invite is sent to the provider.").
    - Provider tasks in the AWS Clean Rooms Console: Receives and accepts the invitation. For the steps the provider performs, see [Setting up AWS Clean Rooms](https://docs.aws.amazon.com/clean-rooms/latest/userguide/setting-up.html).
    - Consumer tasks in Data 360: Runs queries against the shared dataset, according to the permissions defined in the collaboration template.
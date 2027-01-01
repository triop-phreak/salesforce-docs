---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce85966232ec1b07c0af4edc7fc9ddeb3dd98f113eb8ce7f81cf3b44baf58887
title: Activation Targets in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation_targets.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation_targets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf448fe38d463cd766f3a895d52afbb4c6dff433c6e898d0a9c13024e9e7556a
description: Depending on your use case, data can be activated to various targets, from file storage, external activation, or to other data model objects (DMOs) in Data 360. Once you know where you want to act on the segmented data from Data 360, create activation targets for each platform.
products:
  - Data 360
release: "264"
---
# Activation Targets in Data 360

Depending on your use case, data can be activated to various targets, from file storage, external activation, or to other data model objects (DMOs) in Data 360. Once you know where you want to act on the segmented data from Data 360, create activation targets for each platform.

## Create Activation Targets

While activation targets have similar implementation steps, some steps can differ. Review the task steps for the specific target you want to create. To learn more specific considerations or troubleshooting steps, review the task steps for the specific target you want to create.

## Edit or Delete

Once created, you can edit or delete existing targets. The deletion of an activation target applies to all segments using the activation target.

## Enable or Disable

You can also enable or temporarily disable an activation target using the dropdown menu next to an activation target name.

- **[Create a Marketing Cloud Engagement Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_marketing_cloud_activation_target.htm&release=264.0.0&type=5)**  
    To publish segments and batch data model objects (DMO) to Marketing Cloud Engagement business units, create an activation target in Data 360. Select whether Data 360 empties the data extension when an activation publishes zero records.
- **[Create a High Scale Flow Streaming Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_hsf_streaming_activation_target.htm&release=264.0.0&type=5)**  
    Add a High Scale Flow streaming destination so streaming DMO activations can send near real-time data into an activation-triggered flow.
- **[Create a Marketing Cloud Personalization Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_mc_personalization_activation_target.htm&release=264.0.0&type=5)**  
    To publish segments to Marketing Cloud Personalization (formerly Interaction Studio), create an activation target in Data 360.
- **[Create a Data 360 Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_dc_audience_dmo_activation_target.htm&release=264.0.0&type=5)**  
    Create an activation target in Data 360 to publish segments and batch data model objects (DMO) to the Audience DMO. You can access data from segments and DMOs without a direct connection to an internal or external target system by publishing the data to the Audience DMO.
- **[Create a Data 360 Loyalty Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_audiences_activation_target.htm&release=264.0.0&type=5)**  
    To publish segments for use with Loyalty Cloud, create an activation target in Data 360. You can create one activation target for Salesforce.
- **[Create a B2C Commerce Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_commerce_activation_target.htm&release=264.0.0&type=5)**  
    To publish segments to Commerce Cloud, create an activation target in Data 360.
- **[Create a File Storage Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_cloud_file_storage_activation_target.htm&release=264.0.0&type=5)**  
    Create an activation target in Data 360 to publish segments and batch data model objects (DMOs) to external file storage activation platforms like Amazon S3, SFTP, Google Cloud Storage (GCS), or Microsoft Azure blob storage.
- **[Create an External Platform Activation Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_external_activation_platform_activation_target.htm&release=264.0.0&type=5)**  
    To publish segments to your external advertising platforms like Amazon Ads, create an external platform activation target in Data 360. An external platform can have multiple activation targets, but you can attach only one activation target to an external platform account.
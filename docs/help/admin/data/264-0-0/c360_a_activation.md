---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8453694862cc1d451210a0b0ef9a6aa0eb75b4c182e7b053c88df9cbd0f83f87
title: Activation and Activation Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c38d9412a163ae839a295c9841ea741051366bb6868dd8a5d2de60eec19c0741
description: Activation is the process that publishes a segment to your activation platforms, allowing you to take action on that data. An activation target is used to store authentication and authorization information for a given activation platform, like Marketing Cloud Engagement or Meta.
products:
  - Data 360
release: "264"
---
# Activation and Activation Targets

Activation is the process that publishes a segment to your activation platforms, allowing you to take action on that data. An activation target is used to store authentication and authorization information for a given activation platform, like Marketing Cloud Engagement or Meta.

Once you have created a target, you can publish your segments with contact points and additional attributes to that activation target. This enables you to power personalized marketing campaigns, create effective ad campaigns, and deliver consistent customer experiences.

- **[Activation Targets in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_targets.htm&release=264.0.0&type=5)**  
    Depending on your use case, data can be activated to various targets, from file storage, external activation, or to other data model objects (DMOs) in Data 360. Once you know where you want to act on the segmented data from Data 360, create activation targets for each platform.
- **[Activation for Data 360 Segments](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_for_a_segment.htm&release=264.0.0&type=5)**  
    Activation is the process that publishes a segment to activation platforms in Data 360. Before you activate your segments, it's important to review some activation concepts.
- **[Activation for Data 360 Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_dmo_activation.htm&release=264.0.0&type=5)**  
    Use data from various sources to build complete customer profiles by activating a data model object (DMO). This feature presents data in a readily actionable format and facilitates personalized customer experiences. Data 360 offers two methods for DMO activation: streaming and batch, with each designed for different use cases and destinations.
- **[Create an API Activation in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_api_activation.htm&release=264.0.0&type=5)**  
    API activation expands where and how you can initiate activations. API activation gives you the flexibility to use a Data 360 activation from Flow by using an API call.
- **[Activation Record Home in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_activations_publish_history.htm&release=264.0.0&type=5)**  
    Activation record home in Data 360 shows activation outcomes in one place. The activation record home includes activation details, linked activation-triggered flows, and activation history. From this page, you can validate configuration, open related flows, and monitor publish results.
- **[Activation Type and Target Compatibility](https://help.salesforce.com/s/articleView?id=data.c360_a_publish_schedule_activation_target_compatibility.htm&release=264.0.0&type=5)**  
    Summary of activation types, publish schedules, and supported activation targets.
- **[Activation Refresh Types](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_publish_types.htm&release=264.0.0&type=5)**  
    When creating an activation, choose from two refresh types: full or incremental. A full refresh updates all records in the segment during activation. An incremental refresh publishes only the added, updated, and deleted records since the last successful refresh.
- **[Capping Communications for B2C Engagements](https://help.salesforce.com/s/articleView?id=data.c360_a_communication_capping.htm&release=264.0.0&type=5)**  
    Set caps on communications with B2C customers, leads, or prospects to ensure compliance with regulatory requirements, enhance the customer experience, and avoid message fatigue. Optimize your campaign spend budgets across lines of business by applying department-level thresholds. Stay compliant with regulatory requirements by avoiding unsolicited, unregulated communications to targeted entities.
- **[Standardize Activations by Using Activation Templates](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_template.htm&release=264.0.0&type=5)**  
    Use activation templates to define and save reusable activation configurations. These configurations include settings for contact point selection, source priority, filters, enrichment data, and membership filtering. Use these templates to create activations with consistent, predefined settings across all supported activation platforms.
- **[Advertise with Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_ad_audiences_overview.htm&release=264.0.0&type=5)**  
    Use Data 360 to implement advertising strategies with first-party data. Establish a reliable source of truth in Data 360, and connect with external advertising platforms to deliver highly targeted, personalized experiences across every channel.
- **[Troubleshoot Activation Errors](https://help.salesforce.com/s/articleView?id=data.c360_a_activation_troubleshooting.htm&release=264.0.0&type=5)**  
    Get tips for solving common activation errors in Data 360.
- **[Activate Marketing Cloud Data Extensions to Paid Media Channels](https://help.salesforce.com/s/articleView?id=data.c360_a_mce_migration.htm&release=264.0.0&type=5)**  
    Use existing data extensions from Marketing Cloud Engagement (MCE) and Journey Builder to create paid media advertising campaigns on Data 360. Migrate your first-party data into Data 360 to enhance your paid media strategy.
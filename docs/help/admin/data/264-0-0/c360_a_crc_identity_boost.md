---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95817a473dd9790629a070b4ae3d3607fd0132334a145fc67b62717a8b4b7151
title: Identity Boost
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_identity_boost.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_identity_boost.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22d8df65a2cca3a58950ec2870cfd9785a49e0a46247f209efa5bcf7f55bc793
description: Use identity boost to collaborate with identity providers in a clean room and enrich your first-party data with missing contact points. Use the enriched data in your activations to improve match rates.
products:
  - Data 360
release: "264"
---
# Identity Boost

Use identity boost to collaborate with identity providers in a clean room and enrich your first-party data with missing contact points. Use the enriched data in your activations to improve match rates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Creating AppExchange clean room packages: <strong>Developer</strong> Edition (packaging org only)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Installing packages, creating collaborations, and accepting invitations: <strong>Enterprise</strong> Edition (home org)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">You can’t receive or accept collaboration invitations in Developer Edition.</td></tr></tbody></table>

In identity boost, identity is the set of contact points that refer to an individual, such as email addresses and phone numbers. This meaning is separate from identity in enterprise IT, which is about authenticating a user at login and controlling what that user can access.

An identity provider maintains available contact point information in its identity graph and links the contact points that belong to the same person. When the consumer shares their first-party data in a clean room, the identity provider matches the contact points and returns related contact points that are missing from the first-party data.

For example, for a particular user, the consumer's first-party data includes the email address clark.kent@example.com. The identity provider's graph also includes that same email address, linked to other contact points, such as c.kent@example.net and (512) 555-1212. The identity provider uses clark.kent@example.com as the match key and returns the related contact points that are missing from the consumer's data. When the consumer activates the enriched record to an advertising platform, the platform gains more ways to match the person they want to reach. Activation match rates and campaign reach improve because the platform can match audience members who use different email addresses or phone numbers.

## Identity Boost Collaboration Overview

When a consumer initiates a clean room identity boost collaboration with an identity provider, the provider runs a query in their Snowflake environment. The enriched DMO returns to the consumer's Data 360 org. If the consumer wants to activate segments from this DMO, they choose the raw data or the enriched data. The consumer can only activate the enriched data to Ad Audience partner platforms. While the identity boost collaboration stays active, enriched segments stay available for activation.

## Privacy and Data Handling

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Unlike standard clean room use cases, the identity boost use case shares personally identifiable information (PII) in unhashed form with the identity provider. Identity boost doesn't use hashing because address normalization variations (for example, different abbreviations of the same street address) produce different hash values, which reduces match quality. Before mapping your data, make sure that you have all required consumer consents and that you comply with applicable data usage agreements and privacy regulations. Data processing can occur outside your Salesforce region. Review the data sharing disclaimer shown in the mapping wizard before proceeding.

These privacy controls apply to identity boost collaborations.

- The provider receives only the fields that the consumer maps in the mapped template. No other data from the consumer's org is accessible.
- The enriched data that the provider returns is accessible only within approved activation contexts. Consumers can't directly browse or export the enriched PII.
- The data share that Data 360 creates between the consumer and provider is clean room–aware, so you can't reuse it for non-clean room data shares.

## Variations from Other Clean Room Use Cases

Identity boost differs from other clean room use cases in these ways.

  
| Aspect | Standard Clean Room | Identity Boost |
| --- | --- | --- |
| Package type | Data Collaboration Package. | Identity Boost Package. |
| PII handling | You must hash PII before it enters the clean room. | The consumer shares PII in unhashed form with the provider for matching. |
| Provider's data storage | Provider's Data 360 or AWS account. | Provider's Snowflake account. |
| Getting results | Consumer runs a query. | The provider runs the enrichment job in their Snowflake account. Data 360 then automatically refreshes the enriched data in the consumer's org. |
| Output | Aggregated results in an output DMO. | Enriched DMOs with more contact attributes, available for activations. |

- **[Set Up Clean Room Identity Boost](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_set_up_identity_boost.htm&release=264.0.0&type=5)**  
    Setting up and using a clean room identity boost involves steps for both the provider and the consumer. The provider creates a package and sets up their Snowflake environment. The consumer installs the package, creates a collaboration, and maps their data. After the provider accepts the invitation and runs the enrichment job, Data 360 automatically refreshes the enriched data in the consumer's org.
- **[Plan Your Snowflake Environment for Identity Boost](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_plan_snowflake_for_identity_boost.htm&release=264.0.0&type=5)**  
    Before accepting identity boost collaboration invitations, decide how to isolate customer data in your Snowflake account and which region to use. These decisions affect the architecture of every collaboration that you accept, so make them before you receive your first invitation.
- **[Accept Invitation for Clean Room Identity Boost](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_configure_snowflake_trust_relationship.htm&release=264.0.0&type=5)**  
    For each collaboration invitation for Identity Boost, complete the required Snowflake setup, and then accept the invitation in Data 360. Test the Snowflake connection when you accept the invitation.
- **[Identity Boost Custom Collaboration Template](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_id_boost_custom_template.htm&release=264.0.0&type=5)**  
    The identity boost custom collaboration template is a JSON configuration that supports identity enrichment use cases in Data 360 Clean Rooms. Use this template to enrich your first-party individual data with third-party identity attributes, such as real IDs from identity resolution providers, in a privacy-safe environment.

#### See Also

- [_Salesforce Help_: Identity Boost Custom Collaboration Template](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_id_boost_custom_template.htm&release=264.0.0&type=5 "The identity boost custom collaboration template is a JSON configuration that supports identity enrichment use cases in Data 360 Clean Rooms. Use this template to enrich your first-party individual data with third-party identity attributes, such as real IDs from identity resolution providers, in a privacy-safe environment.")
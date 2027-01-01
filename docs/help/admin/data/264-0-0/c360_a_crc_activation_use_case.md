---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 93d19bfafa1048c8812aa940d9926fbfcf583e0e2a3dc9499f9923e6b28b85bc
title: Activation Use Case Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_activation_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_activation_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a4cca1f18cac5f724045838a879061314f76b3a4cc4337c415ba3edd17ab17f
description: The activation use case provides consumers with a privacy-first method to activate their first-party audience data through a provider's media or advertising platform. Rather than transferring entire segment lists, consumers identify matched audiences within the clean room. Data 360 writes the matched records directly to the provider's Amazon S3 bucket for use in campaign activation.
products:
  - Data 360
release: "264"
---
# Activation Use Case Template

The activation use case provides consumers with a privacy-first method to activate their first-party audience data through a provider's media or advertising platform. Rather than transferring entire segment lists, consumers identify matched audiences within the clean room. Data 360 writes the matched records directly to the provider's Amazon S3 bucket for use in campaign activation.

The activation collaboration template contains these parameters.

 
| Parameter | Value |
| --- | --- |
| Party Contributing Data | Both |
| Required Attributes | Segment ID, Member ID, Hashed Email Address |
| Optional Attributes (Provider) | Segment Name, Category, Parent Category |
| Optional Attributes (Consumer) | Segment Name, Engagement Consent, Subscription Consent |
| Query Type | Activate Matched Audience |
| Query Run By | Consumer |
| Result Type | Individual-level matched records |
| Result Received By | Provider |
| Results Stored In | Provider's Amazon S3 bucket |
| Privacy Measures | Private Join, Frequency Capping |

Let's see an example. Consumer A (a retailer) and Provider B (a media network) are collaborating on the activation use case. Both parties must map the same three required attributes before the collaboration can become active.

- Segment ID identifies which of Consumer A's audience segments to activate — for example, a loyalty program segment.
- Member ID is the consumer's internal identifier for each audience member. It appears in the output so the provider can reference the matched record.
- Hashed email address is the match key. Both parties hash their email addresses before contributing them to the clean room, so neither party exposes raw contact data during matching.

Consumer A can also map two optional attributes: engagement consent and subscription consent. If mapped, Consumer A can filter the query to include only members who have given the relevant consent type.

Provider B can map three optional attributes: segment name, category, and parent category. If mapped, these appear in the output alongside the matched records, giving Consumer A richer metadata about which provider segments the matched members belong to.

Consumer A runs the query. The template specifies that the consumer always runs the activation query and that the results go directly to the provider. Data 360 joins the two datasets on the hashed email address and writes the matched records to Provider B's S3 bucket. The output includes matched member IDs and hashed email addresses, plus any optional provider attributes that Provider B chose to map.

Here's an example of the data written to Provider B's S3 bucket when Consumer A runs the query on its loyalty program segment.

      
| Consumer Segment Name | Provider Segment Name | Provider Segment ID | Provider Category | Provider Parent Category | Provider Member ID | Provider Hashed Email Address |
| --- | --- | --- | --- | --- | --- | --- |
| Loyalty Members | Premium Rewards | seg\_4821 | Retail | Shopping | mbr\_00193 | a3f9...d82c |
| Loyalty Members | High-Value Shoppers | seg\_3304 | Retail | Shopping | mbr\_00724 | 7bc1...e041 |
| Loyalty Members | Weekend Browsers | seg\_5512 | Lifestyle | Leisure | mbr\_01085 | 2df4...9a17 |

Each query run creates a separate folder in the provider's S3 bucket at the path: `s3://[your-bucket]/[Collaboration Name]/[Query Name]_[Timestamp]/`

The consumer never sees individual matched records. Data 360 records only the number of rows processed per query run in the Clean\_Room\_Audit\_Log DMO. The consumer has no access to the provider's S3 bucket.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note The provided category and provider parent category columns appear only if the provider includes those optional fields in their mapped template. The Engagement Consent and Subscription Consent fields are optional consumer attributes. If mapped, you can apply filters to restrict the matched audience to users who have given the appropriate consent before the query runs.

#### See Also

- [_Salesforce Help_: Clean Room Activation](https://help.salesforce.com/s/articleView?id=data.c360_a_crc_clean_room_activation.htm&language=en_US)
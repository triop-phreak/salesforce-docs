---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8865aaa7202a0f7318f87338659078be3e0907f2bd6288a4b45dabaf47c5f78b
title: Privacy Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_privacy_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_privacy_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 679b42606b8875c7aac138a00681d2f30dada439569bc283098407379816da6f
description: The Customer 360 Data Model privacy subject tracks and stores certain data privacy preferences. Keep in mind that deciding how to honor customer privacy preferences is up to you.
products:
  - Data 360
release: "264"
---
# Privacy Data Model

The Customer 360 Data Model privacy subject tracks and stores certain data privacy preferences. Keep in mind that deciding how to honor customer privacy preferences is up to you.

![small privacy overview data model diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DataCloud_PrivacyOverview_DataModel_082824_zh.png)

For more details and a larger image, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/privacy-overview.html).

These privacy DMOs are represented in Data 360.

  
| DMO | Description | Reference Doc Link |
| --- | --- | --- |
| Authorization Form Consent | A Data 360 DMO for details about where, when, and how consent was granted for a specific form, terms and conditions, or privacy policy. | [Authorization Form Consent DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationformconsentdmo-dmo.html) |
| Communication Subscription | A Data 360 DMO for a customer's subscription preferences for a specific communication. | [Communication Subscription DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptiondmo-dmo.html) |
| Communication Subscription Consent | A Data 360 DMO for a customer's engagement or communication channel preferences. | [Communication Subscription Consent DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptionconsentdmo-dmo.html) |
| Contact Point Consent | A Data 360 DMO for an individual's consent preferences for a specific contact point, such as an email address, including double opt-in information. | [Contact Point Consent DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointconsentdmo-dmo.html) |
| Engagement Channel Type Consent | A Data 360 DMO for an individual's privacy preferences for a specific engagement channel, such as SMS or email. | [Engagement Channel Type Consent DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypeconsentdmo-dmo.html) |
| Party Consent | A Data 360 DMO for an individual's consent preferences. | [Party Consent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyconsentdmo-dmo.html) |

## Contact Consent Configuration

  
| DMO | Description | Reference Doc Link |
| --- | --- | --- |
| Authorization Form | A Data 360 DMO for terms and conditions, such as a privacy policy, contract, or consent form. | [Authorization Form DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationformdmo-dmo.html) |
| Authorization Form Data Use | A Data 360 DMO for data uses that an individual consents to in an authorization form. | [Authorization Form Data Use DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationformdatausedmo-dmo.html) |
| Authorization Form Text | A Data 360 DMO for an authorization form's text and language settings. | [Authorization Form Text DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationformtextdmo-dmo.html) |
| Communication Subscription Timing | A Data 360 DMO for a customer's timing preferences for receiving a communication subscription. | [Communication Subscription Timing DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptiontimingdmo-dmo.html) |
| Data Use Purpose Consent Action | A Data 360 DMO for an individual's consent preferences for consent actions, such as sharing data for billing or service. | [Data Use Purpose Consent Action DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-datausepurposeconsentactiondmo-dmo.html) |

## Contact Consent Setup

  
| DMO | Description | Reference Doc Link |
| --- | --- | --- |
| Communication Subscription Channel Type | A Data 360 DMO for an engagement channel used to reach customers, such as SMS or email. | [Communication Subscription Channel Type DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-communicationsubscriptionchanneltypedmo-dmo.html) |
| Consent Action | A Data 360 DMO for an action that an individual consents to for their data, such as data collection or web activity tracking. | [Consent Action DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-consentactiondmo-dmo.html) |
| Consent Status | A Data 360 DMO for a consent status, such as opted in or opted out of data collection. | [Consent Status DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-consentstatusdmo-dmo.html) |
| Data Use Legal Basis | A Data 360 DMO for a legal basis for contacting a customer, such as billing or a contract. | [Data Use Legal Basis DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-datauselegalbasisdmo-dmo.html) |
| Data Use Purpose | A Data 360 DMO for the purpose of contacting a prospect or customer, such as billing, marketing, or surveys. | [Data Use Purpose DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-datausepurposedmo-dmo.html) |

## Engagement

  
| DMO | Description | Reference Doc Link |
| --- | --- | --- |
| Engagement Channel Type | A Data 360 DMO for the engagement channels that support individual preferences. For example, an individual can set consent preferences for SMS but not phone calls. | [Engagement Channel Type DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.html) |
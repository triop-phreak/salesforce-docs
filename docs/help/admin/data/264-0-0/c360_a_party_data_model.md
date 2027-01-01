---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abd892c5db00a9688fdb96ee0ee2eb18ae95a5f8b18b3f1f01ef8cfcfb2891dc
title: Party Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_party_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_party_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49f3b2a7d30e0ebac11dfb409097f134f6161e26f6adaad55e3bdd8ea239afe9
description: The Customer 360 Data Model party subject groups data model objects (DMOs) that reflects contact information (personal or business) for a specific customer or account.
products:
  - Data 360
release: "264"
---
# Party Data Model

The Customer 360 Data Model party subject groups data model objects (DMOs) that reflects contact information (personal or business) for a specific customer or account.

The term “party” can refer to a subject area, a DMO called Party Identification, or unique identifying fields in Data 360.

  
| Term | Description | How It’s Used |
| --- | --- | --- |
| Party Subject Area | A group of related DMOs that store contact data. | Groups related DMOs in the data model. |
| Party Identification DMO | A DMO that stores identifying details about a contact, such as a driver's license number. | Data stream data is mapped to this DMO. |
| Party Identification ID | The primary key field of the Party Identification DMO. | Uniquely identifies each contact record in the DMO. |
| Party | A reference ID field in the Party Identification DMO. | Acts as a foreign key that links the Party Identification DMO to the Individual DMO. |

The party data model includes the individual, account, and, if using identity resolution, unified individual DMOs.

![small party overview data model diagram](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/DataCloud_PartyOverview_DataModel_082824_zh.png)

For more details, visit the [Data Model Gallery](https://developer.salesforce.com/docs/platform/data-models/guide/party-overview.html).

These DMOs are represented in the party subject area.

  
| DMO | Description | Reference Doc Link |
| --- | --- | --- |
| Account | A Data 360 DMO for an account's relationship with your company. | [Account DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.html) |
| Account Contact | A Data 360 DMO for an individual's role in an account. | [Account Contact DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.html) |
| Contact Point Address | A Data 360 DMO for a party's mailing address. | [Contact Point Address DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.html) |
| Contact Point App | A Data 360 DMO for a party's software application on a specific device. | [Contact Point App DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.html) |
| Contact Point Email | A Data 360 DMO for a party's email address. | [Contact Point Email DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.html) |
| Contact Point Phone | A Data 360 DMO for a party's phone number. | [Contact Point Phone DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.html) |
| Contact Point Social | A Data 360 DMO for a party's social media information. | [Contact Point Social DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointsocialdmo-dmo.html) |
| Individual | A Data 360 DMO for a person, such as a contact or customer. | [Individual DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.html) |
| Lead | A Data 360 DMO for a person or company interested in your company's products or services. | [Lead DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.html) |
| Party Identification | A Data 360 DMO for identifiers that identify a party, such as a driver's license or birth certificate. | [Party Identification DMO Reference](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-partyidentificationdmo-dmo.html) |
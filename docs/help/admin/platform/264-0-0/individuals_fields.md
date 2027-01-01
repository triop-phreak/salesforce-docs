---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d522a9256b7e8fc192a91f265ffaa1bad83a6390660f1b39901f1a421712461c
title: Fields in Data Privacy Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/individuals_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.individuals_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 585d1b400bebfd3c7b95fa5b422bc83dbbcc3e8b3cc7d17879e80b2a54422049
description: Get the skinny on the fields that appear in data privacy records based on the Individual object. Data privacy records store certain privacy settings for your customers.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Fields in Data Privacy Records

Get the skinny on the fields that appear in data privacy records based on the Individual object. Data privacy records store certain privacy settings for your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions, including partner and customer community users.</td></tr></tbody></table>

 
| Field | Description |
| --- | --- |
| Birth Date | The customer’s birth date. |
| Block Geolocation Tracking | Preference to not track geolocation on mobile devices. |
| Consumer Credit Score | The individual’s credit score (for example, 740). |
| Consumer Credit Score Provider Name | The name of the company that provided the credit score. |
| Conviction Count | The number of convictions for the customer. |
| Death Date | The individual’s death date. |
| Don’t Market | Preference to not receive marketing materials. |
| Don’t Process | Preference to not process personal data, which can include collecting, storing, and sharing personal data. |
| Don’t Profile | Preference to not process data for predicting personal attributes, such as interests, behavior, and location. |
| Don’t Solicit | Preference to not solicit products and services. |
| Don’t Track | Preference to not track customer web activity and whether the customer opens email sent through Salesforce. |
| Export Individual’s Data | Preference to export personal data for delivery to the individual. |
| Forget This Individual | Preference to delete records and personal data related to this individual. |
| Individual’s Age | Indication for whether the individual is considered to be a minor. |
| Influencer Rating | A measure of the person's influence, irrespective of how we do business with them. |
| Is Homeowner | Indicates whether the customer owns a home. |
| Military Service | Indicates whether the customer has served in the military. |
| Number of Children | The number of children the customer has. |
| Occupation | The customer’s occupation. Maximum length is 150 characters. |
| OK to Store PII Data Elsewhere | Indication that you can store personally identifiable information outside of their legislation area. For example, you could store an EU citizen’s personal data in the US. |
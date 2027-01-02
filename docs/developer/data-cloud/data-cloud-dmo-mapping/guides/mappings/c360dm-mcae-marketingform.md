---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d24b749db6d62c6a2a19970d82bb9ab48d28dc6d4cf9b32bd0e9b6eab4ca2878
title: "Marketing Cloud Account Engagement: MarketingForm Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-mcae-marketingform.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-mcae-marketingform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6393c4593978d1f20e3aac474f12fe7241fc218225e2a146a37756d561af845
products:
  - Data 360
---
# Marketing Cloud Account Engagement: MarketingForm Mapping

After a data stream is deployed, the Marketing Cloud Account Engagement data bundle maps source objects from Account Engagement to data model objects (DMOs) in Data 360. The MarketingForm object includes form asset data from forms embedded in Account Engagement landing pages and from form handlers.

## Data Bundle

- Marketing - Account Engagement CRM

## DLO to DMO Mapping

These data mappings relate to the MarketingForm object used with the Account Engagement connector. You can add to the data mappings, but don’t change the automatically generated mappings.

| DLO Field         | DLO Field Data Type | DMO                 | DMO Field                        | Additional Details                                                                            |
| ----------------- | ------------------- | ------------------- | -------------------------------- | --------------------------------------------------------------------------------------------- |
| Marketing Form ID | text                | Website Publication | Id                               | Primary Key                                                                                   |
| Marketing Form ID | text                | Website Publication | Digital Content Id               |                                                                                               |
| Campaign ID       | dateTime            | Website Publication | Engagement Date Time             |                                                                                               |
| Name              | text                | Website Publication | Engagement Channel Action Status |                                                                                               |
| Marketing Form ID | text                | Digital Content     | Engagement Channel Action Type   | Primary Key                                                                                   |
| Name              | text                | Digital Content     | Engagement Type                  |                                                                                               |
| Content Type      | text                | Digital Content     | Digital Content Type             | If the type of the Marketing Form is FormHandler, then `pi_formHandler`; otherwise, `pi_form` |

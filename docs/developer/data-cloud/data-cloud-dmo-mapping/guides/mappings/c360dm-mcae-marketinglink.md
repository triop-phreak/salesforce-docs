---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fbf6796fcd5ce5e7bc0fa529f65e5be244184837ac95cd1958439484733ee4ae
title: "Marketing Cloud Account Engagement: MarketingLink Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-mcae-marketinglink.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-mcae-marketinglink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 202714fa7f081d6c4071cf06862ff7dad634177c6958efdda2a605bdea18f4ba
products:
  - Data 360
---
# Marketing Cloud Account Engagement: MarketingLink Mapping

After a data stream is deployed, the Marketing Cloud Account Engagement data bundle maps source objects from Account Engagement to data model objects (DMOs) in Data 360. The MarketingLink object includes link and file asset data from Account Engagement.

## Data Bundle

- Marketing - Account Engagement CRM

## DLO to DMO Mapping

These data mappings relate to the MarketingLink object used with the Account Engagement connector. You can add to the data mappings, but don’t change the automatically generated mappings.

| DLO Field         | DLO Field Data Type | DMO                 | DMO Field                      | Additional Details                                                                     |
| ----------------- | ------------------- | ------------------- | ------------------------------ | -------------------------------------------------------------------------------------- |
| Marketing Link ID | text                | Website Publication | Id                             | Primary Key                                                                            |
| Marketing Link ID | text                | Website Publication | Digital Content Id             |                                                                                        |
| Campaign ID       | text                | Website Publication | Campaign Id                    |
| Name              | text                | Website Publication | Id                             | Primary Key                                                                            |
| Marketing Link ID | text                | Digital Content     | Engagement Channel Action Type | Primary Key                                                                            |
| Name              | text                | Digital Content     | Name                           |                                                                                        |
| Content Type      | text                | Digital Content     | Digital Content Type           | If the type of the Marketing Link is File, then `pi_file`; otherwise, `pi_trackedLink` |

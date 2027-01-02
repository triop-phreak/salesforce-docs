---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7268e6fef0163b35547141d0ba02e87310974633da18eef876e57943b23a29a2
title: "Marketing Cloud Account Engagement: ListEmail Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-mcae-listemail.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-mcae-listemail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16944916330063bd6c5095492e7a864986e1fe118dc33c42566545739f94a180
products:
  - Data 360
---
# Marketing Cloud Account Engagement: ListEmail Mapping

After a data stream is deployed, the Marketing Cloud Account Engagement data stream maps source objects from Account Engagement to data model objects (DMOs) in Data 360.

## Data Bundle

- Marketing - Account Engagement CRM

## DLO to DMO Mapping

These data mappings relate to the ListEmail object used with the Account Engagement connector. You can add to the data mappings, but don’t change the automatically generated mappings.

| DLO Field          | DLO Field Data Type | DMO                | DMO Field     | Additional Details |
| ------------------ | ------------------- | ------------------ | ------------- | ------------------ |
| List Email Page ID | text                | Bulk Email Message | Id            | Primary Key        |
| Campaign ID        | text                | Bulk Email Message | Campaign Id   |                    |
| From Address       | text                | Bulk Email Message | FromAddress   |                    |
| From Name          | text                | Bulk Email Message | FromName      |                    |
| Has Attachment     | text                | Bulk Email Message | HasAttachment |                    |
| Html Body          | text                | Bulk Email Message | HtmlBody      |                    |
| Name               | text                | Bulk Email Message | Name          |                    |
| Scheduled Date     | text                | Bulk Email Message | ScheduledDate |                    |
| Subject            | text                | Bulk Email Message | Subject       |                    |

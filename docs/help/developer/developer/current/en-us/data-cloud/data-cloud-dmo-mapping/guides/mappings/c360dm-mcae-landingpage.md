---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ad5531b91c04cb0f21fd111a4736f5334f1e218261eb33192ecbd797431cb962
title: "Marketing Cloud Account Engagement: LandingPage Mapping"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/mappings/c360dm-mcae-landingpage.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-mcae-landingpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 24b7883ec8e374b39f339723da0fe0e8368f9bac3c4ad06ddfd52bf4c0a368a7
products:
  - Data 360
---
# Marketing Cloud Account Engagement: LandingPage Mapping

After a data stream is deployed, the Marketing Cloud Account Engagement data bundle maps source objects from Account Engagement to data model objects (DMOs) in Data 360. The LandingPage object includes Engagement data stream maps source objects from Account Engagement to data model objects (DMOs) in Data 360. The LandingPage object includes Account Engagement landing page data and data from Account Engagement tracking codes.

## Data Bundle

- Marketing - Account Engagement CRM

## DLO to DMO Mapping

These data mappings relate to the LandingPage object used with the Account Engagement connector. You can add to the data mappings, but don’t change the automatically generated mappings.

| DLO Field       | DLO Field Data Type | DMO                 | DMO Field            | Additional Details      |
| --------------- | ------------------- | ------------------- | -------------------- | ----------------------- |
| Landing Page ID | text                | Website Publication | Id                   | Primary Key             |
| Landing Page ID | text                | Website Publication | Digital Content Id   |                         |
| Campaign ID     | dateTime            | Website Engagement  | Campaign Id          |                         |
| Name            | text                | Website Engagement  | Name                 |                         |
| Landing Page ID | text                | Digital Content     | Id                   | Primary Key             |
| Name            | text                | Digital Content     | Name                 |                         |
| Content Type    | text                | Digital Content     | Digital Content Type | Static `pi_landingPage` |

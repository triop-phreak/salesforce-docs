---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbfbbd9f84ade1844fef4e1763a0bd74c28297e390b2e1abd8e84fc72d16d42c
title: "Data Quality Calculated Insights: Contributing Contact Points"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_resolution_troubleshooting_ci_contact_points_overgrouping.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_resolution_troubleshooting_ci_contact_points_overgrouping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e70716bcd7ed2128ebd259ed453f2ffd66e268cc169fe46917b4430cce94832a
description: Review occurrences of repeat values for Contact Point Address, Contact Point Email, Contact Point Phone, and Party Identification objects. Use this calculated insight after data ingestion, but before creating an identity resolution ruleset.
products:
  - Data 360
release: "264"
---
# Data Quality Calculated Insights: Contributing Contact Points

Review occurrences of repeat values for Contact Point Address, Contact Point Email, Contact Point Phone, and Party Identification objects. Use this calculated insight after data ingestion, but before creating an identity resolution ruleset.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip Improving data quality in your source data source improves unified profiles in Data 360. To improve source data:

- Consider removing repeat values from your source data and ingesting data into Data 360 again.
- Consider filtering out repeat values using a formula field in Data Streams.

![DQ Source - Address Contact Point](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

DQ Source - Address Contact Point

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip Modify the SQL in the example based on your data mappings.

```sql
SELECT
 ssot__ContactPointAddress__dlm.ssot__AddressLine1__c AS AddressLine1__c,
 ssot__ContactPointAddress__dlm.ssot__CityId__c AS CityId__c,
 ssot__ContactPointAddress__dlm.ssot__CountryId__c AS CountryId__c,
 APPROX_COUNT_DISTINCT( ssot__ContactPointAddress__dlm.ssot__PartyId__c ) AS unq_Individuals__c,
 APPROX_COUNT_DISTINCT( ssot__ContactPointAddress__dlm.ssot__Id__c ) AS cnt_Occurances__c,
 APPROX_COUNT_DISTINCT(ssot__Individual__dlm.ssot__FirstName__c) AS unq_FirstNames__c
FROM ssot__ContactPointAddress__dlm
 LEFT JOIN ssot__Individual__dlm ON ssot__Individual__dlm.ssot__Id__c = ssot__ContactPointAddress__dlm.ssot__PartyId__c
GROUP BY
 AddressLine1__c,
 CityId__c,
 CountryId__c
```

![DQ Source - Email Contact Point](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

DQ Source - Email Contact Point

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip Modify the SQL in the example based on your data mappings.

```sql
SELECT
 ssot__ContactPointEmail__dlm.ssot__EmailAddress__c AS EmailAddress__c,
 APPROX_COUNT_DISTINCT(ssot__ContactPointEmail__dlm.ssot__PartyId__c) AS unq_Individuals__c,
 APPROX_COUNT_DISTINCT(ssot__ContactPointEmail__dlm.ssot__Id__c) AS cnt_Occurances__c,
 APPROX_COUNT_DISTINCT(ssot__Individual__dlm.ssot__FirstName__c) AS unq_FirstNames__c
FROM ssot__ContactPointEmail__dlm
 LEFT JOIN ssot__Individual__dlm ON ssot__Individual__dlm.ssot__Id__c = ssot__ContactPointEmail__dlm.ssot__PartyId__c
GROUP BY
 EmailAddress__c 
```

![DQ Source - Phone Contact Point](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

DQ Source - Phone Contact Point

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip Modify the SQL in the example based on your data mappings.

```sql
SELECT
 ssot__ContactPointPhone__dlm.ssot__FormattedE164PhoneNumber__c AS FormattedE164PhoneNumber__c,
 APPROX_COUNT_DISTINCT(ssot__ContactPointPhone__dlm.ssot__PartyId__c) AS unq_Individuals__c,
 COUNT(ssot__ContactPointPhone__dlm.ssot__Id__c) AS cnt_Occurances__c,
 APPROX_COUNT_DISTINCT(ssot__Individual__dlm.ssot__FirstName__c) AS unq_FirstNames__c
FROM ssot__ContactPointPhone__dlm
 LEFT JOIN ssot__Individual__dlm ON ssot__Individual__dlm.ssot__Id__c = ssot__ContactPointPhone__dlm.ssot__PartyId__c
GROUP BY
 FormattedE164PhoneNumber__c
```

![DQ Source - Party Identifier Contact Point](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

DQ Source - Party Identifier Contact Point

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_tip.png)

Tip Modify the SQL in the example based on your data mappings.

```sql
SELECT
 ssot__PartyIdentification__dlm.ssot__PartyIdentificationTypeId__c AS Type__c,
 ssot__PartyIdentification__dlm.ssot__Name__c AS Name__c,
 ssot__PartyIdentification__dlm.ssot__IdentificationNumber__c AS Number__c,
 COUNT(ssot__PartyIdentification__dlm.ssot__Id__c) cnt_Occurances__c,
 APPROX_COUNT_DISTINCT(ssot__PartyIdentification__dlm.ssot__PartyId__c) unq_Individuals__c,
 APPROX_COUNT_DISTINCT(ssot__Individual__dlm.ssot__FirstName__c) AS unq_FirstNames__c
FROM ssot__PartyIdentification__dlm
 LEFT JOIN ssot__Individual__dlm ON ssot__Individual__dlm.ssot__Id__c = ssot__PartyIdentification__dlm.ssot__PartyId__c
GROUP BY
 Type__c,
 Name__c,
 Number__c
```
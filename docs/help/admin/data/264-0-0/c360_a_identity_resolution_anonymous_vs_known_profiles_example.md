---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15d6562c6da3be8e6eb9ee94ee9667c87277f6669b1af7a0877166ae43ae80c9
title: Unify Anonymous and Known Individual Profiles Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_anonymous_vs_known_profiles_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_anonymous_vs_known_profiles_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b6f5be9d453392abb92dd9bd23e4c3d35cb0cb0493ee64a3cc9e24fd25df233
description: This example shows how known and anonymous individual profiles are unified.
products:
  - Data 360
release: "264"
---
# Unify Anonymous and Known Individual Profiles Example

This example shows how known and anonymous individual profiles are unified.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

These profile and engagement data lake objects (DLOs) combine to create three unified individual profiles. After unifying the data with a match rule, the first unified profile is anonymous, and the other two are known.

**DLO 1: Marketing Cloud Engagement Source Individuals Data Stream**

      
| Subscriber Id | Data Source | Is Anonymous | First Name | Last Name | Email | Registration Id |
| --- | --- | --- | --- | --- | --- | --- |
| SUB-6014 | SFMC\_1487860 | 0 | Howard | Davis | hdavis@gmail.com | 9091-7065 |
| SUB-4161 | SFMC\_1487860 | 0 | Lisa | Jones | L.Jones@yahoo.com | 5751-8359 |

The Engagement Mobile SDK Registration Id is a shared identity across Data 360 and MobilePush (in Marketing Cloud Engagement). The Registration Id is a unique identifier generated when a mobile app is installed.

**DLO 2: Mobile Identity Data Stream**

       
| Individual Id | Data Source | Is Anonymous | First Name | Last Name | Email | Registration Id | Timestamp |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 18123-1001 | My\_Mobile\_App | 1 |   |   |   | 6571-8001 | 2021-12-16 12:00:00 |
| 18123-1002 | My\_Mobile\_App | 1 |   |   |   | 9091-7065 | 2021-12-16 12:00:00 |
| 18123-1005 | My\_Mobile\_App | 1 |   |   |   | 5751-8359 | 2021-12-16 12:00:00 |
| 18123-1005 | My\_Mobile\_App | 0 | Lisa | Jones | L.Jones@yahoo.com | 5751-8359 | 2021-12-16 12:10:00 |

**DLO 3: Mobile Engagement Clicks Data Stream**

    
| Event Id | Data Source | Device Id | URL | Timestamp |
| --- | --- | --- | --- | --- |
| 88111-3001 | My\_Mobile\_App | 18123-1001 | https://www.northerntrailoutfitters.com/default/homepage | 2021-12-16 12:00:00 |
| 88111-4001 | My\_Mobile\_App | 18123-1002 | https://www.northerntrailoutfitters.com/default/homepage | 2021-12-16 12:00:00 |
| 88111-5001 | My\_Mobile\_App | 18123-1005 | https://www.northerntrailoutfitters.com/default/homepage | 2021-12-16 12:00:00 |
| 88111-5002 | My\_Mobile\_App | 18123-1005 | https://www.northerntrailoutfitters.com/default/kids | 2021-12-16 12:00:01 |
| 88111-5003 | My\_Mobile\_App | 18123-1005 | https://www.northerntrailoutfitters.com/default/kids-toddlers | 2021-12-16 12:00:03 |
| 88111-5004 | My\_Mobile\_App | 18123-1005 | https://www.northerntrailoutfitters.com/default/toddler-zipline-rain-pant-3010742AZ1.html | 2021-12-16 12:00:07 |
| 88111-5005 | My\_Mobile\_App | 18123-1005 | https://www.northerntrailoutfitters.com/default/checkout-login | 2021-12-16 12:00:10 |
| 88111-5006 | My\_Mobile\_App | 18123-1005 | https://www.northerntrailoutfitters.com/default/checkout?stage=shipping#shipping | 2021-12-16 12:00:11 |

Identity Resolution Match Rule: Party Identification Identification Number (Exact); Additional Information: Party Identification Type (App Identifier) and Party Identification Name (Mobile SDK Shared Identifier)

**Unified Profiles**

       
| Unified Individual Id | Is Anonymous | First Name | Last Name | Email | Registration Id | Unified Profile Category | Profile Explanation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UUID-1 (18123-1001) | 1 |   |   |   | 6571-8001 | Anonymous | This unified profile contains only anonymous source data from the Mobile Identity Data Stream (DLO 2) and the Mobile Engagement Clicks Data Stream (DLO 3). |
| UUID-2 (18123-1002, SUB-6014) | 0 | Howard | Davis | hdavis@gmail.com | 9091-7065 | Known | This unified profile contains anonymous source data from the Mobile Identity Data Stream (DLO 2) and known source data from the Engagement Source Individuals Data Stream (DLO 1). Profiles with both source data types are categorized as known. |
| UUID-3 (18123-1005, SUB-4161) | 0 | Lisa | Jones | L.Jones@yahoo.com | 5751-8359 | Known | This unified profile contains known source data from the Mobile Identity Data Stream (DLO 2) and known source data from the Engagement Source Individuals Data Stream (DLO 1). |
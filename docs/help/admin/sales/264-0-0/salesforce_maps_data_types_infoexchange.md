---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d77cad5c8a03886ced900a731f8911b2d8f1431e703cfbe836a3b2652cdd6c0
title: Data Types and Information Exchanges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_data_types_infoexchange.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_data_types_infoexchange.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 711f5163934983768e53fa71623b5fbe7340e4b81725634ec9e0422dec282a9b
description: Salesforce Maps processes the various data types to support mapping and scheduling. Salesforce Maps treats Record and Organization IDs as ephemeral data within Salesforce S3 requests and never sends them to third parties.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Data Types and Information Exchanges

Salesforce Maps processes the various data types to support mapping and scheduling. Salesforce Maps treats Record and Organization IDs as ephemeral data within Salesforce S3 requests and never sends them to third parties.

Data Type Definitions  
| Term | Description |
| --- | --- |
| Addresses | The location details of a place, such as street, city, and postal code. |
| Appointments | A scheduled time at a location, including the expected duration. |
| Locations | The precise latitude and longitude coordinates of a place. |
| Polygons | A mathematical representation of a geographical area. |
| Record metadata | Numerical weights assigned to a record, such as priority or urgency. |
| Route metadata | Numerical weights that define a routing solution, such as the minimum time between locations. |

Summary of information exchanges

Every request that Salesforce Maps sends includes the Salesforce Organization ID.

- - Auto Assignment: Requests include Record IDs, Geographical IDs, and Locations.
    - Data Layers: Requests use Geographical IDs to return Polygons, Locations, and Business Data.
    - Routing and Scheduling: Requests include Record IDs, Shifts, Locations, Appointments, Travel Mode, and metadata.
    - Images: Requests use visualization metadata and polygons to return PNG images.
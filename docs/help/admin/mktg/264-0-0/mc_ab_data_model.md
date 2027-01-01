---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d47b8c4639033a1250ac00874682dcc66c2d40c63d5b01409cca848110b7c80
title: Predictive Intelligence Content Dimension Package Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_ab_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_ab_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c88a3d3735ca7e481e0155ae275eb176a3d5b8e1a0e3d1b2989754f5594ebf6
description: Review the data model for the Marketing Cloud Engagement data extensions used in the Predictive Intelligence Content dimension package.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Predictive Intelligence Content Dimension Package Data Model

Review the data model for the Marketing Cloud Engagement data extensions used in the Predictive Intelligence Content dimension package.

## PI\_CONTENT

    
| Field Name | Description | Type and Length | Required | Primary Key |
| --- | --- | --- | --- | --- |
| content\_id | Content ID | text(256) | Y | N |
| availability | Indicates live content | bool | N | N |
| title | Title | text(1000) | N | N |
| uuid | UUID | text(256) | Y | Y |

## PI\_CONTENTATTRIBS

    
| Field Name | Description | Type and Length | Required | Primary Key |
| --- | --- | --- | --- | --- |
| content\_id | Content ID | text(256) | Y | N |
| AttribName | Name of attribute in name and value pair | text(1000) | N | N |
| AttribValue | Value of attribute in name and value pair | text(1000) | N | N |

## PI\_CONTENTVIEWS

    
| Field Name | Description and Comments | Type and Length | Required | Primary Key |
| --- | --- | --- | --- | --- |
| content\_id | Content ID | text(256) | N | N |
| user\_id | User ID | text(256) | Y | Y |
| session\_id | Session ID | text(256) | N | N |
| search | Search Term | text(1000) | N | N |
| timestamp | Timestamp | text(date/time) | Y | Y |
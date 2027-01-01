---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d2c1bd7b7f5a6788a8371038439356f02477f7d29dff2da199fe3187dcc5a6c1
title: Configure Custom Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/fs_pas_next_custom.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_custom.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e8bf7edb54551dcbe5b270b68b3e9eeaaf37b4dcda652eba252e94911318755
description: To gain the deeper insights that Proactive Asset Service has to offer, several custom fields must be configured.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Custom Fields

To gain the deeper insights that Proactive Asset Service has to offer, several custom fields must be configured.

## Create Custom Fields

To create the fields, go to **Object Manager**, and then **Fields and Relationships** in the Asset and Product objects:

- On the Asset object:
    - Field Name = TotalUsage, Data Type = number
    - Field Name = TotalUsageUOM, Data Type = text
- On the Product object:
    - Field Name = ExpectedLifespan, Data Type = number
    - Field Name = ExpectedLifespanUOM, Data Type = text
    - Field Name = ExpectedLifetimeUsage, Data Type = number
    - Field Name = ExpectedLifetimeUsageUOM, Data Type = text

## Map the Custom Fields

Manually map the custom fields to the corresponding DMO fields. Go to Data Cloud and then **Data Stream**. Click each data stream listed. Click **Review** under Data Mapping, map the fields listed, and save and close the mapping.
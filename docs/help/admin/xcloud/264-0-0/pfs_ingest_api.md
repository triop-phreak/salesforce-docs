---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3ddaee6ace8806f8de51b4273da515cf021257d865e1dfbe0c55e9194693043
title: Create an Ingestion API Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pfs_ingest_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pfs_ingest_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dbd1e399a6715dcff0cbdda1aa2419455aa4f780aadff000624c2216f60295a
description: Push data from an external system into Data Cloud with Ingestion API.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Ingestion API Connection

Push data from an external system into Data Cloud with Ingestion API.

Optionally, use an Ingestion API Connector to connect with Ingestion API. Ingestion API is a REST API and offers two interaction patterns: bulk and streaming. The streaming pattern accepts incremental updates to a dataset as those changes are captured, while the bulk pattern accepts CSV files in cases where data syncs occur periodically. The same data stream can accept data from the streaming and the bulk interaction. For more information, see **[Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ingestion-api.html)**.
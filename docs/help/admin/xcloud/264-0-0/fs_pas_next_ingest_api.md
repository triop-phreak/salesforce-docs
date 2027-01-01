---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 345d485af3eed72360db9a0c4dfbaf3aa60e90df12e3e180430d992e6235177b
title: Create an Ingestion API Connection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/fs_pas_next_ingest_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.fs_pas_next_ingest_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bf57a79768b8f814ee3ae20536ed65c583ab5c67898d96720e867284b91e90f
description: Push data from an external system into Data Cloud with Ingestion API.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create an Ingestion API Connection

Push data from an external system into Data Cloud with Ingestion API.

Optionally, you can use an Ingestion API Connector to connect with Ingestion API. Ingestion API is a REST API and offers two interaction patterns: bulk and streaming. The streaming pattern accepts incremental updates to a dataset as those changes are captured, while the bulk pattern accepts CSV files in cases where data syncs occur periodically. The same data stream can accept data from the streaming and the bulk interaction. For more information, see **[Ingestion API](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-ingestion-api.html)**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cec0df0df00418649244d07db0a11b2414c24de786a4f9f5a700b2b6d653c1a2
title: Retrieve Metadata
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-query-api-reference/metadata/c360a-api-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd98dc003931a27d0a0a76cd379193fee19762226b86cb41be48109e88b2a406
products:
  - Data 360
---
# Retrieve Metadata

Use Metadata API endpoints to retrieve metadata for entities in Data 360.

## Metadata Endpoints

- [**GET /api/v1/metadata**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-metadata.md)

  - Retrieves metadata for entities, including fields, indexes, relationships, and primary keys.
  - Supports filtering by entity type, category, and name.

- [**GET /api/v1/metadataEntities**](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/data-cloud-query-api-reference/c360a-api-v1-metadata-entities.md)
  - Retrieves a flat list of entities without their fields or indexes.
  - Supports filtering by entity type and category.

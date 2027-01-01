---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7743d9443aa12def623079aeea303a1bf4f0e71fea4fadbaee62ba1fb08ad6e
title: New Connect REST API for Flexible Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_new_connect_api_resource_flexible_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_new_connect_api_resource_flexible_hierarchies.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5d0b1937854284d240711fe761d0dc59a04902bc08920f9b44a28dcad18d332
description: Ensure your flexible hierarchies are in Draft status and meet data model constraints before processing.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Connect REST API for Flexible Hierarchies

Ensure your flexible hierarchies are in Draft status and meet data model constraints before processing.

Validate multiple flexible hierarchies asynchronously.

Make a POST request to the `/connect/flexible-hierarchies/actions/bulk-validate` resource.

New request body: Flexible Hierarchy Bulk Validation Input

New response body: Flexible Hierarchy Bulk Validation Details

#### See Also

- [_FSC Developer Guide_: Flexible Hierarchy Bulk Validation (can be outdated or unavailable during release preview)](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/connect_resources_flexible_hierarchy_bulk_validate.htm)
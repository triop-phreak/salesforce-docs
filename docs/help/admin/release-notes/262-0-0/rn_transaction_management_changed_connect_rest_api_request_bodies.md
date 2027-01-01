---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8918788ce20c0bcd79091fef62e6901ef4da333bffa9b2a2a2570ff20a094bd0
title: Changed Connect REST API in Transaction Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_transaction_management_changed_connect_rest_api_request_bodies.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_changed_connect_rest_api_request_bodies.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 012b991c59e8534e0b84df8dca77fef52e6805b33d8efc804008c7e1d40cfe97
description: Query a specific set of fields on an sObject rather than all fields to improve performance. Use the enhanced Read Sales Transaction API to accept an sObject name along with the specific field names to query.
products:
  - Cross Cloud
release: "262"
---
# Changed Connect REST API in Transaction Management

Query a specific set of fields on an sObject rather than all fields to improve performance. Use the enhanced Read Sales Transaction API to accept an sObject name along with the specific field names to query.

## Changed Connect REST API Request Body

Read Sales Transaction Input

This request body has these new properties.

- `sobjectFieldMap`—Specifies the mapping of an sObject name to a list of its sObject field names. If you specify the field names, the request queries only the specified fields on the sObject. If you specify an empty list, the request queries all fields on the sObject.
- `filters`—Specifies the filter conditions to query the context data.

#### See Also

- [_Revenue Cloud Developer Guide_: Transaction Management Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/qoc_business_apis.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c48b8aa12c89c2915b77cdbcafabd0b9bf1f5c71a6948120c68dfde1f7a0b69b
title: Flow for Rate Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/rate-management/metadata-types/rate-management-flow-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/rate-management-flow-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9be14750d91fd94a3d371947d580157f6047d95a4c679e2c20cf52ce09971862
products:
  - Revenue Cloud
---

# Flow for Rate Management

Represents the metadata associated with a flow. With Flow, you can create an application that takes users through a series of pages to query and update the records in the database. You can also run logic and provide branching capability based on user input to build dynamic applications.

## FlowActionCall

Rate Management exposes additional actionType values for the FlowActionCall metadata type.

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`actionType`|InvocableActionType (enumeration of type string)|Required. The action type. Additional valid values for Rate Management include `invokeRatingService`—Invoke the rating service to rate the usage records.|


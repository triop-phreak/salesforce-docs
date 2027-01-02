---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecf9431b0e519846ed0e28a452ce8f688968627d6aac08594f687b3381959303
title: DescribeApprovalLayoutResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describeapprovallayoutresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describeapprovallayoutresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a20ad59034fb4f8db9cfaee14c6c77d8f1975fbc6ce91cb96df12faaaf5b543
products:
  - Salesforce Platform
---

# DescribeApprovalLayoutResult

The describeApprovalLayout() call returns a DescribeApprovalLayoutResult object containing top-level record type information about the passed-in sObjectType.

Your client application can traverse this object to retrieve detailed metadata about the approval layout.

| Name              | Type                                                | Description                                            |
| ----------------- | --------------------------------------------------- | ------------------------------------------------------ |
| `approvalLayouts` | [DescribeApprovalLayout](#describeapprovallayout)[] | List of all the approval layouts in use by the object. |

## DescribeApprovalLayout

Represents an individual item in the [DescribeApprovalLayout](#describeapprovallayout) list.

| Name          | Type                                                                                               | Description                                                                                                                                                                                       |
| ------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`          | ID                                                                                                 | Unique ID of this ApprovalLayout. For information on IDs, see [ID Field Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/field_types.htm#i1435616). |
| `label`       | string                                                                                             | Label of the approval layout.                                                                                                                                                                     |
| `layoutItems` | [DescribeLayoutItem](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describelayout-describelayoutresult.md#describelayoutitem)[] | Array of one or more fields assigned to the approval layout.                                                                                                                                      |
| `name`        | string                                                                                             | API name of the approval layout.                                                                                                                                                                  |

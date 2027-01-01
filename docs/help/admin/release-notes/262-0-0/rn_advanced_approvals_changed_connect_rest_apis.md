---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf990227cb57fc91c26cde0b3cfe7a06c334ad5128b5db217b124bca8b30c7f3
title: Changed Connect REST API in Advanced Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_advanced_approvals_changed_connect_rest_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_advanced_approvals_changed_connect_rest_apis.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82828cfbc1b01b5d7c093b7e4c3fa92375894951e9cd298a4815d4b1b0272aa7
description: Use the enhanced Preview Approval API to gain visibility into your business processes by previewing stage information and assignee details. Manage complex, multi-step approvals and task assignments.
products:
  - Cross Cloud
release: "262"
---
# Changed Connect REST API in Advanced Approvals

Use the enhanced Preview Approval API to gain visibility into your business processes by previewing stage information and assignee details. Manage complex, multi-step approvals and task assignments.

## Changed Connect REST API Request Body

Preview Approval Input

This request body has this new property.

`inputParameters`—Specifies the list of input parameters to preview.

## Changed Connect REST API Response Body

Preview Approval

This response body has these new properties.

- `stage`—Specifies the API name and label of an approval stage.
- `assigneeDetails`—Specifies the details of an approval assignee, such as ID, name, type, API name, and email.
- `dependencies`—Specifies dependencies among approval steps, which are entry conditions based on the status of a previous step within the same stage.

#### See Also

- [_Revenue Cloud Developer Guide_: Preview Approval (POST)](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_preview_approvals.htm)
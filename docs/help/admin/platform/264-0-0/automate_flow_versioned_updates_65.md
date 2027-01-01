---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7405d42aecb3dc990793581623e2c50a22d3f6201afda4818cb3471e748f3cb5
title: Winter ’26 (API Version 65.0)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_versioned_updates_65.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_versioned_updates_65.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce4bfad2487bc5766f089a23e4e0aebcdafdd10e6f309330b6bd2320ea1ae71c
description: These updates affect only flows that are configured to run on API version 65.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Winter ’26 (API Version 65.0)

These updates affect only flows that are configured to run on API version 65.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Prevent Fields Used in Data Tables from Being Deleted

Now, if a field’s in use in a data table column and you try to delete it, you get a link to the flow so you can update your data table before deleting the field. To delete a field that’s used in a data table column, in the Object Manager, click **Flow Version** to open the flow and remove the field from the data table. Then, delete the field.

## Data Tables Automatically Update After Field or Language Changes

Now, if you change the user or org language settings, or update a field's label or API name, those changes are automatically reflected in your data tables. Previously, language and field names used in data tables had to be manually updated after any changes. Also, API name updates caused flow run-time errors.
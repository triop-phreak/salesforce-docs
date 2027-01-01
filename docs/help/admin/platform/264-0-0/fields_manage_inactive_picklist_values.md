---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ddb2e97ce9585e16f68df85f74863bd23d66b8d153713221c54b3d04fa010bf
title: Manage Inactive Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_manage_inactive_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_manage_inactive_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7ebff133f238b0d28b6acb4f702b61b9583dd13edc2da48542c0fe8ce8a25ab
description: Establish upper bound limits, deactivate, reactivate, or remove a value from a restricted or unrestricted picklist.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Manage Inactive Picklist Values

Establish upper bound limits, deactivate, reactivate, or remove a value from a restricted or unrestricted picklist.

### Required Editions

Inactive picklist values can be a result of an import or intentionally removing the value from the list of available values for future use. In certain cases, importing text fields can create numerous unwanted picklist fields. Managing your inactive picklist values and enforcing limits on inactive values for unrestricted picklists can improve performance and improve your Salesforce org’s overall health.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

- **[Get a List of Custom Picklist Fields with Inactive Values](https://help.salesforce.com/s/articleView?id=platform.fields_get_picklists_with_inactive_values.htm&release=264.0.0&type=5)**  
    Get email notifications when custom picklist fields have more than 4,000 inactive values and then use this information to bulk delete the inactive unused values. This feature is available only for custom picklists with predefined values.
- **[Bulk Delete Inactive Picklist Values](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_delete_inactive_values.htm&release=264.0.0&type=5)**  
    Managing your inactive picklist values and enforcing limits on the number of inactive values for custom picklists can improve performance and the overall health of your Salesforce org. If you have a picklist with a large number of inactive unused values, you can bulk delete them.
- **[Establish a Picklist Upper Bound Limit](https://help.salesforce.com/s/articleView?id=platform.fields_establish_upper_bound_limit.htm&release=264.0.0&type=5)**  
    You can enforce an upper bound limit of inactive values on existing picklists. The limit is enforced on the inactive values of unrestricted, custom picklists whose numbers don’t exceed the allowable limit. By default, all new unrestricted picklists have an enforced limit of 4,000 inactive values.
- **[Convert a Text Field to a Picklist Field](https://help.salesforce.com/s/articleView?id=platform.fields_converting_field_to_picklist.htm&release=264.0.0&type=5)**  
    By default, an upper bound limit of 4,000 is applied to inactive unrestricted picklists for each field. If you exceed this limit when converting a text field to a picklist field, you get an error message.
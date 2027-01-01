---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d97f36be694886e82ec6fcef660e556bc96da05aac20c73fac0f56c668250c5
title: Flow Operations and Read-Only Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_considerations_readonlyfields_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_considerations_readonlyfields_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1556efebf840c6a5527b670c217f490fc0f9104bc25e197a286da05a9fbecd6c
description: Understand when flows have read-only access to field values. You can control the behavior when a flow tries to update a read-only field and remove read-only field values from flow operations.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Operations and Read-Only Fields

Understand when flows have read-only access to field values. You can control the behavior when a flow tries to update a read-only field and remove read-only field values from flow operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

- **[Read-Only Field Restrictions for Flow Record Processing](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_readonlyfields.htm&release=264.0.0&type=5)**  
    Fields the running user can't edit are inaccessible to the flow during record creation and updates. This happens when the user lacks field-level permissions or when the field is a system field.
- **[Control What Happens When a Flow Tries to Set Values for Read-Only Fields](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_readonlyfields_behavior.htm&release=264.0.0&type=5)**  
    When a flow tries to perform an action, such as create or update records, it uses a flow request to set values for specific fields. But what happens if the running user doesn’t have edit access to all those fields? When you use a record variable or record collection variable in Create Records and Update Records elements, that’s up to you. To control the behavior, select or deselect the Filter inaccessible fields from flow requests preference.
- **[Fix Read-Only Field Errors in Flow](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_readonlyfields_fix.htm&release=264.0.0&type=5)**  
    Troubleshoot flows that try to update fields that the running user doesn't have edit permissions for.
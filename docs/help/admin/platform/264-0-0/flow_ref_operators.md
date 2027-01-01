---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e15db6c705e9fdc42750f5f52442f15c4761d2ceb28e6a644c116f127a2d8e79
title: Flow Operators
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_operators.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f1105afe5b5476711fc8868a33bdb97a83979a44f19eebcd8c4dbca376a35b49
description: Operators behave differently, depending on what you’re configuring. In Assignment elements, operators let you change resource values. In conditions and filters, operators let you evaluate information and narrow the scope of a flow operation.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Operators

Operators behave differently, depending on what you’re configuring. In Assignment elements, operators let you change resource values. In conditions and filters, operators let you evaluate information and narrow the scope of a flow operation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

- **[Flow Operators in Assignment Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_assignment.htm&release=264.0.0&type=5)**  
    Use Assignment element operators to change the value of a selected resource.
- **[Flow Operators in Decision, Wait, and Collection Filter Elements](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_condition.htm&release=264.0.0&type=5)**  
    Use condition operators to verify the value of a selected resource. Use conditions in Decision, Wait, and Collection Filter elements.
- **[Flow Operators in Data Elements and Record Choice Sets](https://help.salesforce.com/s/articleView?id=platform.flow_ref_operators_filter.htm&release=264.0.0&type=5)**  
    Filter conditions narrow the scope of records that the flow operates on. For example, use filter conditions to update only the contacts that are associated with the Acme Wireless account. When you add an Update Records element, use filter conditions to narrow the scope to just the contacts whose parent account is Acme Wireless. The In and Not In operators are available only in Create Records, Get Records, and Update Records elements.
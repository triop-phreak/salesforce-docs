---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9f3d212a24b0ac541f4d8ab5c4c61c81c65e731dd0ae60308ab82ebc3f1f4fa
title: Resolve a Process Exception
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/om_resolve_a_process_exception.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.om_resolve_a_process_exception.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d143bc41af9c90cdc70d145ed0f695b6830d7640938e8ab70536b2abcb2e1c4
description: After you identify the cause of a process exception, you can resolve the issue and continue normal processing on the order summary.
products:
  - Commerce
  - Salesforce Order Management
release: "264"
---
# Resolve a Process Exception

After you identify the cause of a process exception, you can resolve the issue and continue normal processing on the order summary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.om_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

The steps required to resolve a process exception vary depending on the cause and severity of the exception. Generally, following the same basic sequence of steps resolves most process exceptions.

1. Review the Process Exception record.
2. Identify the cause of the process exception.
3. Fix the issue that caused the process exception.
4. Set the status of the Process Exception record to Resolved.
5. Restart order processing for the order summary.
    
    - Set the status of the Order Summary to Created and then back to Approved, or
    - Set the status of the Fulfillment Order to New, or
    - Relaunch the Fulfillment Flow using Flow Builder

#### See Also

- [Check for Active Process Exceptions](https://help.salesforce.com/s/articleView?id=commerce.om_check_for_active_process_exceptions.htm&release=264.0.0&type=5 "When a process exception occurs, Order Management creates a process exception record and generates a notification that appears at the top of the associated Order Summary page. The process exception typically states the problem that requires user review or intervention. Your business logic and workflows determine whether to continue processing an order summary when an exception occurs. When necessary, you can suspend order processing until the issue is reviewed and resolved.")
- [Create a Process Exception](https://help.salesforce.com/s/articleView?id=commerce.om_create_a_process_exception.htm&release=264.0.0&type=5 "Create a process exception to manage a processing issue that isn’t automatically identified by your order management processing business logic.")
- [View Process Exception Details](https://help.salesforce.com/s/articleView?id=commerce.om_view_a_process_exception.htm&release=264.0.0&type=5 "A process exception record contains details about the cause of the processing failure.")
- [Identify the Cause of a Process Exception](https://help.salesforce.com/s/articleView?id=commerce.om_identify_cause_of_a_process_exception.htm&release=264.0.0&type=5 "Process exceptions can occur at any stage in the order lifecycle. Identifying the cause of a process exception is the first step toward resolving the issue.")
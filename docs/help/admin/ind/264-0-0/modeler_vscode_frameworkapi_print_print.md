---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c1be7eba6230c8528cebac36241daa64764677bbf488ab1b7421d9a5e4abd4dd
title: Print
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_frameworkapi_print_print.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_print.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8946dd53aaa66386d9f00f406cec50bb9bf753cb1d265a688256a023084b3b21
description: This section describes the APIs that are used for the print series.
products:
  - Consumer Goods
release: "264"
---
# Print

This section describes the APIs that are used for the print series.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

- **[printerClearQueue()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printerclearqueue.htm&release=264.0.0&type=5)**  
    Use this function to remove all items and database entries from the queue. This function can move items from a failed to a new state.
- **[printerEnablePrinterQueue()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printerenableprinterqueue.htm&release=264.0.0&type=5)**  
    Use this function to enable or disable the queuing mechanism in the printer engine. You can set or reset this function by passing either true or false in the parameter.
- **[printerGetPrintStatus()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printergetprintstatus.htm&release=264.0.0&type=5)**  
    Use this function to retrieve the status of the last Print command.
- **[printerGetQueueStatus()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printergetqueuestatus.htm&release=264.0.0&type=5)**  
    Use this function to fetch the current status of queuing by specifying whether it’s enabled or disabled.
- **[printerPrint(Name,reportData,numCopies)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printerprint.htm&release=264.0.0&type=5)**  
    Use this function to print all the items in the queue if the queuing mechanism is enabled. If the mechanism is disabled, this function requires the same parameters as `printToPrint()` and prints any report that is passed. It goes through the database table and retrieves one report at a time for queuing.
- **[printerReprint()](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printerreprint.htm&release=264.0.0&type=5)**  
    Use this function to reprint all the items or just failed items in the queue based on the `reprintAll` parameter.
- **[printerUpdateQueue(Name,reportData,numCopies)](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_frameworkapi_print_printerupdatequeue.htm&release=264.0.0&type=5)**  
    Use this function to either add a new report to the queue, remove any report from the queue, or modify the number of copies of any existing report. This function creates a database table if the table does not exist and adds, modifies, or deletes an entry for each report in the database.
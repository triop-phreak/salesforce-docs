---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7996eea6d18eaaf96711c28e410c37f967f47c40fd5fa087633ddb82970a5b80
title: Concur Integration for Event Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_concur_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_concur_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c29c418a2394121d2769dbd65d540e480d5fd5cd7da903fd64a84e91699ad4c6
description: Maintain data integrity and eliminate duplicate reporting by linking actual expenses to Concur expense reports through MuleSoft.
products:
  - Life Sciences
release: "264"
---
# Concur Integration for Event Management

Maintain data integrity and eliminate duplicate reporting by linking actual expenses to Concur expense reports through MuleSoft.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## How Concur Integration Works

The Concur Integration for Event Management functionality lets event management users link the actual expenses from a managed event to their Concur expense reports. MuleSoft then keeps the two systems in sync in both directions, so that users don't have to reconcile or report the same expense twice.

To turn on Concur integration for events, navigate to the Concur Settings tile in the Admin Console and select Sync expenses with Concur. This action enables the Link Expense Report button to each actual expense in the Expenses component of a Managed Event record. Then set Expense Status for Expense Report Mapping and Expense Report Status for Expense Mapping to the required values listed in Admin Console Concur Settings for Event Management. MuleSoft syncs expenses and expense reports with Concur only when these settings use the required values. See [Configure Concur Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_concur_settings.htm&release=264.0.0&type=5 "Define the settings that manage Concur integration with event expenses.").

When you associate an expense with an expense report, the linkage creates an Expense Report Entry record, and the integration statuses of the linked expense and expense report are synchronized, based on the values configured in the Concur settings. The Expense record’s Expense System Integration Status field is updated based on the status value configured in the Concur Integration Expense Status field of the Concur Settings, while the Expense Report record’s Expense System Integration Status field is updated based on the status value configured in the Concur Integration Expense Report Status field.

## Prerequisites

- Create picklist values for the following fields.
    - Expense object’s Expense System Integration Status field: For the integration to work, the picklist values must include Pending, Completed, Error, and Failure. These values are used in the Expense Status for Expense Report Mapping and Concur Integration Expense Status settings in the Admin Console.
    - Expense Report object’s Status field: For the integration to work, the picklist values must include Not Submitted and Rejected. These values are used in the Expense Report Status for Expense Mapping setting in the Admin Console.
    - Expense Report object’s Expense System Integration Status field: For the integration to work, the picklist values must include Pending. This value is used in the Concur Integration Expense Report Status setting in the Admin Console.
    - Managed Event object’s Status field. You can configure any value. The value is used in the Managed Event Status for Expense to Report Mapping setting in the Admin Console.
- Activate the following trigger handlers. See [Manage Trigger Handlers](https://help.salesforce.com/s/articleView?id=ind.lsc_trigger_handler_manage.htm&release=264.0.0&type=5 "View all Life Sciences Customer Engagement trigger handlers in one place, and turn them on or off.").
    - ExpenseReportEntryValidationHandler: The handler is triggered on the Expense Report Entry object. This handler validates the linking or unlinking of an expense and a report when the expense origin is a managed event.
    - ExpenseUpdateSyncValidationHandler: The handler is triggered on the Expense object. When you update any field in the expense record that’s already linked to a report, this handler performs the following checks.
        - The expense’s Expense Origin field points to a managed event.
        - The expense’s expense system integration status is configured in Expense Status for Expense Report Mapping setting.
        - The expense report’s status is configured in the Expense Report Status for Expense Mapping setting.
- Make sure you [create metadata cache configurations](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_create_object_metadata_cache_configuration.htm&release=264.0.0&type=5 "The Life Sciences Cloud Mobile app doesn’t automatically load all Salesforce objects and related data. Configure the object metadata cache to define which objects the mobile app stores locally and whether data syncs one-way or two-way between your Salesforce org and the mobile app. This configuration makes sure your sales reps have access to the data they need in the mobile app.") of type Data for the following objects.
    - Expense
    - Expense Reports
    - Expense Report Entry

To learn more about the Concur integration, refer to the following resources.

- [Set Up Concur Expense Sync by Using Built-In MuleSoft Integration](https://help.salesforce.com/s/articleView?id=ind.lsc_concur_expense_sync_setup_using_mulesoft_integration.htm&type=5&language=en_US)
- [Concur Expense Sync via MuleSoft](https://anypoint.mulesoft.com/exchange/org.mule.examples/concur-expense-sync-impl/minor/2.0/)

- **[Considerations for Concur Integration with Events](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_considerations_for_concur_integration.htm&release=264.0.0&type=5)**  
    To link an expense report to an expense, unlink an expense report from an expense, or change the expense report linked to an expense, make sure these conditions are met.
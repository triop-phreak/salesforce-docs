---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82148c9402ea396288464f42918b6b2bf4278c6cbcdb5c3efb5b607ca2634092
title: Configure Concur Settings for Event Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_configure_concur_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_concur_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0089d5c4c0cae9ed3db73bf50a9c1db0bfaccd7c2ca93d9ee462e0dc799e1f3b
description: Define the settings that manage Concur integration with event expenses.
products:
  - Life Sciences
release: "264"
---
# Configure Concur Settings for Event Management

Define the settings that manage Concur integration with event expenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d83503e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83503e39 ">To configure Admin Console settings: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83503e39 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

As a prerequisite, make sure you create these picklist values.

- Expense's Expense System Integration Status field: Pending, Completed, Error, and Failure.
- Expense Report's Status field: Not Submitted and Rejected.
- Expense Report Expense System Integration Status field: Pending.

1. To enable actual expenses to sync with Concur, select **Sync expenses with Concur**.
    
    This setting shows the Expense columns and the Link Expense Report button in the Managed Event’s Expenses component.
2. For Expense Status for Expense Report Mapping, select Pending, Completed, Error, and Failure.
    
    Represents expense system integration statuses that indicate that the expense is eligible or allowed to be linked to an expense report.
3. In Concur Integration Expense Status, select **Pending**.
    
    Represents the Expense object’s Expense System Integration Status value that indicates that the expense is eligible for Concur integration.
4. For Expense Report Status for Expense Mapping, select Not Submitted and Rejected.
    
    Represents the expense report statuses that indicate that the expense report is eligible or allowed to be linked to an expense.
5. In Concur Integration Expense Report Status, select Pending.
    
    Represents the Expense Report object’s Expense System Integration Status value that indicates that the expense report is eligible for Concur integration.
6. In Managed Event Status for Expense to Report Mapping, configure managed event statuses that represent that the related expense is eligible for expense report linkage.
7. Save your changes.
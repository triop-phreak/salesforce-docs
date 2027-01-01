---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2250a7d68177c93266f6cd4add005e4478f7be0009f6d9abb5fb0dea8881a97
title: Considerations for Concur Integration with Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_considerations_for_concur_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_considerations_for_concur_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d20b2147f8849a596c3b59f41a46629f4c6f0e41d7930e8d62f8e2064b4ca22
description: To link an expense report to an expense, unlink an expense report from an expense, or change the expense report linked to an expense, make sure these conditions are met.
products:
  - Life Sciences
release: "264"
---
# Considerations for Concur Integration with Events

To link an expense report to an expense, unlink an expense report from an expense, or change the expense report linked to an expense, make sure these conditions are met.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:21.321961620469086%">
        <col style="width:49.46695095948827%">
        <col style="width:29.21108742004265%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d36023e66">Action</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d36023e69">Conditions</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d36023e72">Additional Info</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d36023e66 ">Linking</td>

          <td data-label="Conditions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d36023e69 ">
            <ul>
              <li>The ExpenseReportEntryValidationHandler trigger handler is active.</li>

              <li>The Expense record’s Expense System Integration Status value is Pending,
                Completed, Error, or Failure, and the value is configured in the Selected column
                of the Expense Status for Expense Report Mapping setting.</li>

              <li>The Expense Report record’s Status value is Not Submitted and Rejected, and the
                value is configured in the Selected column of the Expense Report Status for
                Expense Mapping setting.</li>

              <li>The Expense record’s Expense Origin is a managed event, and the managed event’s
                status is in the Selected column of the Managed Event Status for Expense to Report
                Mapping setting. </li>

            </ul>
          </td>

          <td data-label="Additional Info" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d36023e72 ">
            <ul>
              <li>When you link an expense to an expense report, an Expense Report Entry record is
                created (junction object).</li>

              <li>The expense system integration status of the expense and the expense report are
                both updated, based on the value configured in the Concur Integration Expense
                Status and Concur Integration Expense Report Status fields.</li>

              <li>If any of the statuses (Expense.ExpenseSystemIntegration Status,
                ExpenseReport.Status, or ManagedEvent.Status) isn't in the allowed list, linking
                is blocked. </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d36023e66 ">Changing the linked expense report</td>

          <td data-label="Conditions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d36023e69 ">
            <ul>
              <li>The ExpenseUpdateSyncValidationHandler trigger handler is active.</li>

              <li>The Expense record’s Expense System Integration Status value is Pending,
                Completed, Error, or Failure, and the value is configured in the Selected column
                of the Expense Status for Expense Report Mapping setting.</li>

              <li>The Expense Report record’s Status value is Not Submitted and Rejected, and the
                value is configured in the Selected column of the Expense Report Status for
                Expense Mapping setting.</li>

              <li>The Expense record’s Expense Origin is a managed event.</li>

            </ul>
          </td>

          <td data-label="Additional Info" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d36023e72 ">
            <ul>
              <li>You can't change the expense report an expense is linked to when the expense
                report is in a locked state, that is, the record is already submitted, in review,
                or approved.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Action" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d36023e66 ">Unlinking</td>

          <td data-label="Conditions" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d36023e69 ">
            <ul>
              <li>The ExpenseReportEntryValidationHandler trigger handler is active.</li>

              <li>The system integration status of the expense record is "Pending" and it matches
                the value configured in the Concur Integration Expense Status field in the Admin
                Console Concur Setting.</li>

              <li>The system integration status of the expense report record is "Pending" and it
                matches the value configured in the Concur Integration Expense Report Status field
                in the Admin Console Concur Settings.</li>

            </ul>
          </td>

          <td data-label="Additional Info" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d36023e72 ">
            <p>Unlinking is blocked when either of these conditions is true:</p>
            <ul>
              <li>The expense's Expense System Integration Status is Completed, Error, or
                Failure.</li>

              <li>The expense report's Status is Submitted, In Review, Approved, Rejected, or
                Deleted.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

## Validations

- An expense report can be linked to multiple expenses, but an expense can be linked to only one expense report.
- You can create an expense-to-expense report mapping only for a managed event whose status is eligible for mapping. That is, the event's status must be in the Selected column of the Managed Event Status for Expense to Report Mapping setting. This validation applies only to expense records whose Expense Origin field points to the managed event.
- You can unlink the expense report linked to an expense only when the system integration statuses of the expense record and the expense report record are both "Pending" and they match the values specified in Concur Integration Expense Status and Concur Integration Expense Report Status fields in the Admin Console Concur Settings.
- If the Sync expenses with Concur checkbox is deselected, existing expenses that are already linked to expense reports aren’t deleted. You continue to see the expense reports in the Expense Report Entry records and the Expense records. You can create an Expense Report Entry record directly from the App Launcher.
- Some statuses allow linking but block unlinking. You can link an expense with a Completed, Error, or Failure status, or link an expense to a Rejected expense report, but you can't unlink them.
- Even when the Sync expenses with Concur checkbox is inactive, MuleSoft continues to process expense report entries that are in a pending state.

## Synchronization Behavior

When the web and the iPad sync, updates flow in both directions. Changes made on web reflect on the mobile, and vice versa.

The following table compares synchronization behavior in the web and mobile apps.

  
| Functionality | Web | Mobile |
| --- | --- | --- |
| User interactions | Changed directly on the server. | Saved locally on the iPad, and later synced with the server. |
| Invalid actions | The user can try the action, the server rejects the invalid action by using trigger handlers. | The mobile deactivates or grays out the actions that it already knows are invalid. |
| Validations | Server-side validations on the web run at the time of user interaction, that is, when the user links, changes, or unlinks a report. | Server-side validations run when the iPad syncs with the server. |
| Offline use | The web is online-first and runs on the server. | The iPad is offline-first; users can make changes while offline, and these changes are synced with the server later. |
| Status updates | The web updates the statuses of the expense and the expense report directly on the server. | The mobile updates the statuses of the expense and the expense report on the device, and sends the status updates to the server during sync. |
| Report list | The web searches through the applicable expense reports on the server. | Mobile uses the expense reports that are already synced to the device first. If none are stored locally, it fetches reports from the server. |

#### See Also

- [Post-Approval Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_approval_tasks.htm&release=264.0.0&type=5 "After your manager approves your plan, add the estimated expense for the event and finalize the logistics provider. Then, send out invites to attendees. Monitor their responses and update their record statuses accordingly.")
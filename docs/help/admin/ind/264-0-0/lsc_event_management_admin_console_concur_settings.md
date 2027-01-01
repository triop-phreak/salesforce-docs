---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 032f139bf1c7c0a7127413e3af3b320599f221ac3fa3e110ea0b4a4664ead00e
title: Admin Console Concur Settings for Event Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_admin_console_concur_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_admin_console_concur_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fef80ad1e305bb57850902beeec1ca48358884ed0b850b11e80a5392bf3a9f5
description: Before you enable Concur synchronization for events, learn more about the Admin Console configurations that help you manage the integration.
products:
  - Life Sciences
release: "264"
---
# Admin Console Concur Settings for Event Management

Before you enable Concur synchronization for events, learn more about the Admin Console configurations that help you manage the integration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

You can find these settings in the Concur Settings tile of the Admin Console.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important For MuleSoft to integrate expenses with Concur expense reports, configure the Expense Status for Expense Report Mapping and Expense Report Status for Expense Mapping fields with the status values in the following table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d93666e74">Configuration</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d93666e77">What it does </th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d93666e80">Required Values</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d93666e83">Additional Information </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Configuration" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e74 ">Sync expenses with Concur</td>

          <td data-label="What it does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e77 ">Enables users to link actual expenses with Concur expense reports. Controls the
            visibility of the Expense Report column and the Link Expense Report button in the
            Expenses component of a managed event record.</td>

          <td data-label="Required Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e80 ">On</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e83 ">MuleSoft processes an Expense Report Entry record in Pending status, even when
            this checkbox is deselected.</td>

        </tr>
        <tr class="">
          <td data-label="Configuration" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e74 ">Concur Integration Expense Status</td>

          <td data-label="What it does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e77 ">Specifies the expense record’s expense system integration status that indicates
            that the expense is eligible for Concur integration. </td>

          <td data-label="Required Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e80 ">Pending (Default)</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e83 ">After an expense is linked to an expense report, the Expense record’s Expense
            System Integration Status field is updated based on the value configured in this
            field. </td>

        </tr>
        <tr class="">
          <td data-label="Configuration" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e74 ">Concur Integration Expense Report Status</td>

          <td data-label="What it does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e77 ">Specifies the expense report record’s expense system integration status that
            indicates that the expense report is eligible for Concur integration. </td>

          <td data-label="Required Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e80 ">Pending (Default)</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e83 ">After an expense is linked to an expense report, the Expense Report record’s
            Expense System Integration Status field is updated based on the value configured in
            this field.</td>

        </tr>
        <tr class="">
          <td data-label="Configuration" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e74 ">Expense Status for Expense Report Mapping</td>

          <td data-label="What it does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e77 ">Represents the expense system integration statuses that allow linking. Controlled
            by the Expense record’s Expense System Integration Status field.</td>

          <td data-label="Required Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e80 ">Pending, Completed, Error, Failure</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e83 ">
            <ul>
              <li>Expenses with a Completed, Error, or Failure status can be linked but can't be
                unlinked.</li>

              <li>If the required values aren't configured in Expense Status for Expense Report
                Mapping, linking is blocked.</li>

              <li>If no value is configured in Expense Status for Expense Report Mapping, linking
                is blocked.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Configuration" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e74 ">Expense Report Status for Expense Mapping </td>

          <td data-label="What it does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e77 ">Represents the expense report statuses that allow linking. Controlled by the
            Expense Report record’s Status field.</td>

          <td data-label="Required Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e80 ">Not Submitted, Rejected </td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e83 ">
            <ul>
              <li>At the time of linking an expense to an expense report, only the expense reports
                whose statuses are Not Submitted or Rejected, as configured in Expense Report
                Status for Expense Mapping configuration, are shown as options for the
                expense-to-expense report linkage.</li>

              <li>Expense reports with a Rejected status can be linked but can't be unlinked.</li>

              <li>If the required values aren't configured in Expense Report Status for Expense
                Mapping, linking is blocked.</li>

              <li>If no value is configured in Expense Report Status for Expense Mapping, linking
                is blocked.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Configuration" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e74 ">Managed Event Status for Expense to Report Mapping </td>

          <td data-label="What it does" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e77 ">Represents the managed event record’s status. Makes an event’s expenses eligible
            for linking to an expense report. </td>

          <td data-label="Required Values" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e80 ">Configure any value</td>

          <td data-label="Additional Information" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d93666e83 ">This validation applies only when the managed event is configured as the expense
            record’s expense origin.</td>

        </tr>
      </tbody>
    </table>

- **[Configure Concur Settings for Event Management](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_configure_concur_settings.htm&release=264.0.0&type=5)**  
    Define the settings that manage Concur integration with event expenses.
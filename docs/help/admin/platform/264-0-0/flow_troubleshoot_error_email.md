---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5afd00a8afdc7caf7e76e5cdeaabc913c9415980548632c65db2f08dfca98699
title: Select Flow and Process Error Email Recipients
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_troubleshoot_error_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_troubleshoot_error_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76e22847676b499b98d5c63df36e917edbd8c3957c06594757adf19c51f725e3
description: When a process or flow interview fails, a detailed email is sent to the admin who last modified the process or flow. However, sometimes the admin isn’t the best person to act on the details of what ran and what went wrong. In that case, you can send error emails to the Apex exception email recipients.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Select Flow and Process Error Email Recipients

When a process or flow interview fails, a detailed email is sent to the admin who last modified the process or flow. However, sometimes the admin isn’t the best person to act on the details of what ran and what went wrong. In that case, you can send error emails to the Apex exception email recipients.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d86462e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86462e57 ">To edit process automation settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86462e57 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86462e57 ">To create, update, and delete flow list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86462e57 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

Process and flow error emails include the data that's involved in the process or flow, including user-entered data.

1. From Setup, enter Automation in the Quick Find box, and then select **Process Automation Settings**.
2. For Send Process or Flow Email to, select who receives the error emails.
    - If you select **User Who Last Modified the Process or Flow**, error emails are sent to the user who last modified the flow that has the error.
    - If you select **Apex Exception Email Recipients**, error emails are sent to the addresses listed on the [Apex Exception Email](https://developer.salesforce.com/docs/atlas.en-us.250.0.apexcode.meta/apexcode/apex_exception_definition.htm#unhandled_exception_emails) page in Setup.
3. Save your changes.

#### See Also

- [Troubleshooting Flow Run Time Errors](https://help.salesforce.com/s/articleView?id=platform.flow_troubleshoot_email.htm&release=264.0.0&type=5 "Learn how to troubleshoot and resolve flow errors and unexpected behavior in your flows that occur after activation. Interpret error emails, and use best practices to identify and resolve issues quickly.")
- [What Happens When an Apex Exception Occurs?](https://help.salesforce.com/s/articleView?id=platform.code_apex_exceptions.htm&language=en_US)
- [What Happens When a Process Fails?](https://help.salesforce.com/s/articleView?id=platform.process_troubleshoot_runtime.htm&release=264.0.0&type=5 "When a user does something that triggers a process, such as create a record, and the process fails, the user gets an error message. The error message includes the process name, error ID, and sometimes technical information that the user can give to you, the Salesforce admin. You can use the error ID to locate the detailed error email that is sent when the process failed.")
- [Customize What Happens When a Flow Fails](https://help.salesforce.com/s/articleView?id=platform.flow_build_logic_fault.htm&release=264.0.0&type=5 "Learn how fault paths customize what happens when a flow fails. Choose how to notify admins, guide users, and take a follow-up action.")
- [Process Automation Settings](https://help.salesforce.com/s/articleView?id=platform.automation_about_settings.htm&release=264.0.0&type=5 "Salesforce provides various settings for platform automation to help customize and streamline business processes.")
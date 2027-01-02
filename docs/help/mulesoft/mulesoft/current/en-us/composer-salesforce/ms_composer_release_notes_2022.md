---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: d6738f2346eece88791dd7dc0f689496d1c67ac5f3d5f35d1d399852cec91dda
title: Release Notes for MuleSoft Composer for Salesforce - 2022
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer-salesforce/ms_composer_release_notes_2022.md
canonical_url: https://docs.mulesoft.com/composer-salesforce/ms_composer_release_notes_2022
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 11b0a70dab7ff8b6b308e7488d04dfca689fbadb7f92580bbc0d2700b1c95dc5
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
---
product: Composer for Salesforce
---

# Release Notes for MuleSoft Composer for Salesforce - 2022

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use MuleSoft Composer for Salesforce to build connected experiences faster. You don’t need to wait
for development resources to unlock data, integrate apps, and automate business processes that
create real customer value.

New versions are automatically available once they are released; you don’t need to perform any tasks
to move to the new version.

See
[Known Issues and Limitations for MuleSoft Composer for Salesforce](https://docs.mulesoft.com/composer-salesforce/ms_composer_release_notes_ki)
for a list of known issues and limitations by date.

## December 23, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>In Salesforce Connector, the <strong>Upload file</strong> and <strong>Download file</strong> actions no longer incorrectly throw a <code>NullPointerException</code> when using an OAuth 2.0 connection.</p></td><td><p>W-12236769</p></td></tr></tbody></table>

## December 15, 2022

### What’s New

- The **On New Message** trigger is once again available for Slack Connector. The following
  enhancements have been made to the trigger:

  - The **Created** field now supports a date picker.

  - The **Limit** field now supports only numeric values.

  - The **Limit** field now defaults to `100`.

  - Messages returned by the trigger now appear in ascending order by time.

- In Slack Connector, the **Conversation ID** field has been renamed to **Conversation Name**.
  Additionally, this field is now supported by a dropdown.

## December 14, 2022

### What’s New

- If you attempt to use a data pill in a scope where the value could be null or empty, a message
  alerting the user now appears.

## December 13, 2022

### What’s New

- In Salesforce Connector, Composer logging now includes enhanced error codes and messages when the
  API returns `ApiFault` errors.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>In ServiceNow Connector, the <strong>New/Updated Record</strong> trigger now picks up messages for all appropriate timestamps.</p></td><td><p>W-12176039</p></td></tr><tr><td><p>In ServiceNow Connector, sudden disconnections in high workload scenarios no longer occur.</p></td><td><p>W-12035222</p></td></tr><tr><td><p>In ServiceNow Connector, the componentorg.apache.commons library is upgraded to version 1.10.0 to address reported security vulnerabilities.</p></td><td><p>W-11913979</p></td></tr><tr><td><p>In ServiceNow Connector, the org.springframework library is upgraded to version 5.3.20 to address reported security vulnerabilities.</p></td><td><p>W-12150392</p></td></tr><tr><td><p>In Salesforce Connector, the triggers and the <strong>Get records</strong> action now support the <code>isTrue</code> and <code>isFalse</code> operators for boolean parameters.</p></td><td><p>W-11752116</p></td></tr><tr><td><p>In Salesforce Connector, the <strong>Delete record</strong> action no longer incorrectly throws a <code>Retrieving metadata for the step failed. Try saving and refreshing the page.</code> error.</p></td><td><p>W-12211471</p></td></tr><tr><td><p>In Salesforce Connector, the triggers no longer have a potential data loss when the watermark is not used properly.</p></td><td><p>W-12128874</p></td></tr><tr><td><p>In Jira Connector, the com.fasterxml.jackson.core library is upgraded to version 2.14.1 to address reported security vulnerabilities.</p></td><td><p>W-11933499</p></td></tr><tr><td><p>In Jira Connector, the org.apache.commons-text library is upgraded to version 1.10.0 to address reported security vulnerabilities.</p></td><td><p>W-12004679</p></td></tr></tbody></table>

## December 12, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>In Zendesk Connector, the com.fasterxml.jackson.core library is upgraded to version 2.13.4.1 to address reported security vulnerabilities.</p></td><td><p>W-11933496</p></td></tr><tr><td><p>In Zendesk Connector, the connection no longer breaks when Zendesk triggers are idle for long durations when deployed on CloudHub.</p></td><td><p>W-12040415</p></td></tr></tbody></table>

## December 7, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Previously, if a deactivated flow was reactivated, that flow would erroneously pick up events that occurred while the flow was deactivated. Now, when a flow is deactivated, the object store data for that flow is erased so that the flow will start fresh upon reactivation.</p></td><td><p>W-12120985</p></td></tr></tbody></table>

## November 29, 2022

### What’s New

- In HTTP Connector, the OAuth 2.0 Authorization Code Grant connection provider now supports the
  ability to set custom request headers for **Token Exchange**, **Token Refresh**, and **Token
  Revoke**.

  Some systems, such as Fortnox and QuickBooks, require sending credentials as request headers
  during the OAuth dance. With custom request headers, you can now connect to these systems using
  HTTP Connector.

## November 17, 2022

### What’s New

- When an error occurs, the **Run History** page now provides the step name, step number, connector
  type, and the error message to enable you to troubleshoot issues within your flow.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>In NetSuite Connector, mapping now works properly when the same custom list field is between multiple items in one record.</p></td><td><p>W-12041041</p></td></tr></tbody></table>

## November 8, 2022

### What’s New

- You can now connect to two new systems: Marketo and Snowflake.

See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## November 3, 2022

### What’s New

- The following record types are now available for NetSuite Connector:

  - DEPARTMENT

  - LOCATION

  - PRICE\_LEVEL

  - SUBSIDIARY

- In HTTP Connector, connectivity tests for the OAuth2 Authorization Code Connection Provider are
  now enabled.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>In NetSuite Connector, the Jackson Databind library is upgraded to version 2.13.4.2 to address reported security vulnerabilities.</p></td><td><p>W-11963381</p></td></tr><tr><td><p>When connected to Jira, HTTP Connector now retrieves error messages when errors occur. Previously errors were only recorded in the Jira log.</p></td><td><p>W-11816468</p></td></tr><tr><td><p>When connected to Shopify, HTTP Connector flow tests no longer run indefinitely and return errors.</p></td><td><p>W-11821763, W-11819981</p></td></tr></tbody></table>

## November 1, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>In Slack Connector, the <strong>On New Message</strong> trigger has been disabled and is no longer available.</p></td><td><p>W-11972430</p></td></tr></tbody></table>

## October 31, 2022

### What’s New

- You can now create new flows from templates. This release includes support for the following
  templates:

  - Create Or Update Jira Issue for Associated Change Request in Salesforce

  - Create Or Update Jira Issue for Associated Work Plan in Salesforce

  - Create Or Update Jira Issue for Associated Work Step in Salesforce

  - Create Change Request in Salesforce for Associated Jira Issue

  - Update Change Request in Salesforce for Associated Jira Issue

  - Create Work Plan in Salesforce for Associated Jira Issue

  - Update Work Plan in Salesforce for Associated Jira Issue

  - Create Work Step in Salesforce for Associated Jira Issue

  - Update Work Step in Salesforce for Associated Jira Issue

  - Create or Update Incident and Asset for Associated ServiceNow Incident

  - Create or Update ServiceNow Incident for Associated Incident in Salesforce

  - Create Configuration Item for Associated Incident Asset in Salesforce

  - Create or Update Netsuite Credit Memo for Associated Posted Credit Memo in Salesforce

  - Create or Update Netsuite Customer for Associated Account in Salesforce

  - Create or Update Netsuite Customer Payment for Associated Processed Payment in Salesforce

  - Create or Update NetSuite Inventory Item for Associated Active Product in Salesforce

  - Create or Update Netsuite Invoice for Associated Posted Invoice in Salesforce

  - Create or Update Netsuite Sales Order for Associated Activated Order in Salesforce

  Templates are patterns that you can leverage to build a flow. All of the steps and field mappings
  are predefined, so you can select the template and enter the missing information for the various
  connectors used (such as connection secrets) to create a flow you can later customize. Since
  templates are pre-built flows, templates not only reduce the barrier to entry and accelerate the
  time to activate the flow, but also include the best practices for flows.

- You can now transfer binary files as field inputs using data pills from within your Composer flow.
  For example, when keeping files in sync between Salesforce instances, you can download binary file
  content from one instance and later upload that same file content to another instance using the
  new **Download file** and **Upload file** actions.

- To facilitate MuleSoft Automation, the subscription pricing method has been reevaluated for
  MuleSoft Composer for Salesforce. To enable this enhancement, a new tab, **Usage Summary**, has
  been added to the MuleSoft Composer for Salesforce landing page. On the **Usage Summary** tab, you
  can view your monthly tasks and credit usage per flow for your organization.

- The following new actions are now available for Jira Connector:

  - **Create project**

  - **Get project**

  - **Update project**

  - **List attachments**

  - **Upload attachments**

  - **Get attachments**

- The following triggers have been renamed in Jira Connector:

  - **Issue updated with Custom Fields** has been renamed to **Issue with Custom Fields was updated
    or created**

  - **Issue updated with Standard Fields only** was renamed to **Issue with Standard Fields only was
    updated or created**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>In Jira Connector, the Result filter has been removed and now tests no longer fail when fields are selected.</p></td><td><p>W-11510054</p></td></tr><tr><td><p>In Jira Connector, the number of Jira projects that appeared in a dropdown was limited. Now, all Jira projects are retrieved in the dropdown.</p></td><td><p>W-11912169</p></td></tr></tbody></table>

## October 27, 2022

### What’s New

- You can now add custom logic, such as `and`, `or`, or `not`, in conditional statements when
  building an action and in If/Else statements.

- In RPA Connector, you can now test an RPA process using sample data without invoking the RPA
  process.

- In RPA Connector, you can now connect directly to your RPA Organization to see your processes by
  clicking the **Create an invokable run config from MuleSoft RPA** button when you are connected to
  your RPA organization and no processes appear in the dropdown for the **RPA Process** field.

- In RPA Connector, when you select the **RPA Process** dropdown, the values that appear are now
  listed in the following format: **<category> / <process name>**. For example, **Claims / Check for
  updates**.

## October 26, 2022

### What’s New

- The following new triggers are now available for HubSpot Connector:

  - **On New Record**

  - **On New or Updated Record**

- In HubSpot Connector, tooltips are now updated and improved for both triggers and actions.

- In Stripe Connector, the **Find Customer** action now supports dynamic metadata.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>In Stripe Connector, fixed security vulnerability found in <code>componentcom.fasterxml.jackson.core : jackson-databind : 2.13.2.2</code>.</p></td><td><p>W-11853409</p></td></tr></tbody></table>

## October 20, 2022

### What’s New

- In Workday Connector, in the **On New or Updated Records** trigger and the **Get Worker Details
  ID** action, the following fields, which enable array values of complex objects from Workday APIs,
  are now available for the **WORKER** object:

  - **Email Addresses**

  - **Job Addresses**

  - **Persona Addresses**

  - **Supervisor Organization Chain**

## October 17, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>In Jira Connector, in the <strong>Get Issue in Jira</strong> action, removed the unnecessary <strong>Select Fields</strong> button.</p></td><td><p>W-11649482</p></td></tr></tbody></table>

## October 13, 2022

### What’s New

- You can now export a flow as a JSON file to share your flow with Support for troubleshooting
  purposes by clicking the wrench icon and selecting **Export**.

## October 12, 2022

### What’s New

- When looping over a selected list of strings in a for each loop, you can now use a single string
  value across multiple cards in the loop.

- The following record types are now available for NetSuite Connector:

  - PARTNER

  - LEAD

  - PROSPECT

## October 10, 2022

### What’s New

- In RPA Connector, the JSON Sanitizer has been implemented to prevent JSON injection.

## October 7, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in which the <strong>Run History</strong> page in Composer unnecessarily displayed an error and sent an email notification for an expired access token. Now the error does not appear and no email is sent. To implement this fix, deactivate and then reactivate your flow.</p></td><td><p>W-11649482</p></td></tr></tbody></table>

## October 6, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in Google Sheets Connector in which an <code>InterruptedException</code> occurred during an MUnit test.</p></td><td><p>W-10887516</p></td></tr><tr><td><p>Fixed the issue in Google Sheets Connector in which the <strong>Create row</strong> action did not work properly when the first column without a header contained values.</p></td><td><p>W-10933097</p></td></tr><tr><td><p>In Google Sheets Connector, the com.fasterxml.jackson.core library is upgraded to version 2.13.4.</p></td><td><p>W-11719209</p></td></tr></tbody></table>

## September 29, 2022

### What’s New

- The OAuth 2.0 Authorization Code grant for authentication in HTTP Connector now supports
  customizing the **Authorization Header Name**, **Authorization Header Value Prefix**, and
  **Authorization Header Custom Value Prefix** fields for the Authorization Header.

## September 9, 2022

### What’s New

- HTTP Connector now supports the OAuth 2.0 Authorization Code grant for authentication.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in NetSuite Connector in which the CURRENCY and CURRENCY_RATE objects did not work for the <strong>Get Records</strong> action.</p></td><td><p>W-11722063</p></td></tr></tbody></table>

## September 7, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in which users could not activate or delete some flows created by other users.</p></td><td><p>W-11668733</p></td></tr></tbody></table>

## September 6, 2022

### What’s New

- You can now transfer binary files as field inputs using data pills from within your Composer flow.
  For example, when keeping files in sync between Box instances, you can download binary file
  content from one instance and later upload that same file content to another instance.

- The `jackson.databind` library is upgraded to version 2.13.4 to address reported security
  vulnerabilities for HTTP Connector.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in HTTP Connector in which the test connectivity was not triggering a refresh with an OCS connection.</p></td><td><p>W-11469764</p></td></tr><tr><td><p>Fixed the issue in HTTP Connector in which OAuth 2.0 refresh tokens from Shopify were not valid.</p></td><td><p>W-11437322</p></td></tr><tr><td><p>Fixed the issue in HTTP Connector in which fields containing an escape sequence (for example, <code>\r</code> for a carriage return) were not properly parsed.</p></td><td><p>W-11072611</p></td></tr><tr><td><p>Fixed the issue in Quickbooks Connector where Sample Data output returned more than one record, even in the case of arrays that are nested fields.</p></td><td><p>W-11388800</p></td></tr></tbody></table>

## August 31, 2022

### What’s New

- Picklist Mapping is now enabled for fields in an action that supports Pick from List. Using
  Picklist Mapping, you can map data from one application with the corresponding data needed by
  another application. This allows you to connect two applications that have different values for a
  similar field and to align the values in those fields across applications. You can determine how
  the possible values of an output field (data pill) map to the possible values of an input field.
  You can reuse the mapping across flows.

## August 29, 2022

### What’s New

- You can now connect a new system: Microsoft Dynamics 365 Business Central.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

- Data Pill Search is now available. You can use this feature to find where a particular data pill
  is used in your flow.

## August 19, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>In ServiceNow Connector, the <strong>Read Timeout</strong> field is updated from 5 seconds to 15 seconds to avoid timeouts on large tables.</p></td><td><p>W-11601586</p></td></tr></tbody></table>

## August 15, 2022

### What’s New

- All users now have permission to view and manage all flows within your organizations.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>In NetSuite Connector, connections using lowercase values in the <code>Account ID</code> field no longer fail.</p></td><td><p>W-11469671</p></td></tr></tbody></table>

## August 8, 2022

### What’s New

- The following record types are now available for NetSuite Connector:

  - SERVICE\_RESALE\_ITEM

  - TIME\_SHEET

  - TIME\_BILL

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>In NetSuite Connector, connections using lowercase values in the <code>Account ID</code> field no longer fail.</p></td><td><p>W-11469671</p></td></tr></tbody></table>

## August 3, 2022

### What’s New

- You can now connect a new system: MuleSoft Robotic Process Automation (RPA).

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## August 2, 2022

### What’s New

- In Salesforce Connector, you can now specify conditions for triggers.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Labels are now properly capitalized in ServiceNow Connector.</p></td><td><p>W-10575461</p></td></tr></tbody></table>

## July 13, 2022

### What’s New

- When deleting a connection, a list of active and inactive flows using the selected connection now
  appears. Using this list, if the connection is:

  - Not used in any flows, you can delete the connection.

  - Used in inactive flows, a list containing the name and count of inactive flows using this
    connection appears. Deleting this connection will affect the listed flows. If you reopen the
    inactive flow, you must select a new connection.

  - Used in active and inactive flows, a list containing the name, count, and status of active and
    inactive flows using this connection appears. If you choose to delete the connection, secondary
    confirmation appears. Prior to deleting the connection, Composer will first attempt to stop the
    flows.

## June 28, 2022

### What’s New

- In NetSuite Connector and Salesforce Connector, empty field values are ignored by default. To
  clear empty values, you can now select the `Clear on Null Values` option.

## June 6, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>In Workday Connector, the connection validation now succeeds even if the user does not have access to the <code>Performance_Management</code> service.</p></td><td><p>W-11193505</p></td></tr><tr><td><p>Fixed reported security vulnerabilities in Workday Connector by upgrading the Spring Framework library from <code>org.springframework:spring-context:5.3.18</code> to <code>org.springframework:spring-context:5.3.20</code>.</p></td><td><p>W-11195299</p></td></tr></tbody></table>

## May 31, 2022

### What’s New

- In NetSuite Connector, empty field values are ignored by default. To clear empty values, you can
  now select the `Clear on Null Values` option.

## May 20, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in Jira Connector in which a blank value in the <strong>Description</strong> field incorrectly returned an invalid input error.</p></td><td><p>W-11107531</p></td></tr></tbody></table>

## May 17, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in Slack Connector in which a null pointer exception occurred after cleaning up markup in a plain text string.</p></td><td><p>W-11031313</p></td></tr></tbody></table>

## May 11, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>ServiceNow Connector now loads metadata for all WebService accessible tables automatically.</p></td><td><p>W-10919969</p></td></tr><tr><td><p>In ServiceNow Connector, patched security vulnerability in dependency <code>org.springframework : spring-beans : 5.3.17</code>.</p></td><td><p>W-10981860</p></td></tr><tr><td><p>In ServiceNow Connector, patched security vulnerability in dependency <code>org.springframework : spring-context : 5.2.7.RELEASE</code>.</p></td><td><p>W-11001899</p></td></tr></tbody></table>

## May 5, 2022

### What’s New

- The following objects are now available for NetSuite Connector:

  - Service Item for Sale

  - Service Item for Purchase

  - Return Authorization

Note that the objects will appear in all caps and with underscores.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the null pointer exception issue that occurred in NetSuite Connector using a trigger that had been previously modified to select a custom object.</p></td><td><p>W-10995359</p></td></tr></tbody></table>

## April 29, 2022

### What’s New

The following actions were added to Workday Connector to enable Workday Financial Management:

- **Create Object**

- **Update Object**

- **Get Object**

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in Workday Connector in which you could not filter fields containing values with the file data type.</p></td><td><p>W-10574439 COCN-667</p></td></tr><tr><td><p>In Workday Connector, when editing a <strong>Job Requisition</strong> action, the <strong>Position Time Type</strong> field is now selectable as a list or set as a data pill.</p></td><td><p>W-10574489 COCN-605</p></td></tr><tr><td><p>When a generic error message is returned from the API in Workday Connector, the error message that occurs in Composer is now informative.</p></td><td><p>W-10574413 COCN-705</p></td></tr><tr><td><p>Improved validation error messages in Workday Connector to make them more specific.</p></td><td><p>W-10574467 COCN-632</p></td></tr><tr><td><p>In Workday Connector, the <strong>Position Title</strong>, <strong>Supervisory Organization</strong>, and <strong>Location</strong> fields are now optional in the <strong>Create Worker</strong> action. However, if the <strong>Location</strong> value is not set on the <strong>Position</strong> object, then the <strong>Location</strong> field is required, or the Create Worker API operation will fail.”</p></td><td><p>W-10574483 COCN-612</p></td></tr><tr><td><p>In Jira Connector, pagination is now enabled to fetch all assignable users in the <strong>Reporter</strong> and <strong>Assignee</strong> fields when using the <strong>Create issue with custom fields</strong> action.</p></td><td><p>W-10934109</p></td></tr></tbody></table>

## April 28, 2022

### What’s New

- You can now connect a new system: HTTP.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## April 26, 2022

### What’s New

- When enabled, checks run every 15 minutes on running flows. If any flow fails, Composer sends an
  email to the owner of the flow.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>In the JIRA Connector, entering a string value containing quotes in the <strong>Description</strong> field no longer causes an invalid JSON parsing request.</p></td><td><p>W-11037529</p></td></tr></tbody></table>

## April 22, 2022

### What’s New

- In the Google Sheets and Slack Connectors, you can now hover over certain triggers, actions, and
  fields to view in-app contextual help.

## April 18, 2022

### What’s New

- Using the **Custom Expression Editor**, you can now use formulas to transform data from one data
  type to another and format it accurately.

## April 12, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in Workday Connector in which the values in the <strong>Currency</strong> and <strong>Pay Plan</strong> fields of an <strong>Update Job Requisition</strong> action were not ordered alphabetically.</p></td><td><p>W-10663753</p></td></tr></tbody></table>

## April 4, 2022

### What’s New

- You can now connect a new system: Google Calendar.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## March 31, 2022

### What’s New

- You can now connect a new system: Gmail.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Updated error messages in Google Sheets Connector for empty list fields in the <strong>Create Row</strong> action.</p></td><td><p>W-10574328</p></td></tr><tr><td><p>Fixed the issue in Google Sheets Connector in which columns without headers were incorrectly assigned the header of the next column with a header.</p></td><td><p>W-10899109</p></td></tr></tbody></table>

## March 28, 2022

### What’s New

- The following objects are now available for NetSuite Connector:

  - Vendor

  - Vendor Bill

  - Purchase Order

## March 23, 2022

### What’s New

- The **On New or Update Invoice** trigger and the **Get Invoices** action are now available for
  Xero Connector.

## March 22, 2022

### What’s New

- You can now use the **Custom Expressions Editor** to build expressions and apply functions in
  Composer. This release supports basic math operators and basic functions such as string, date, and
  number.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in Jira Connector in which flow triggers were not activated if the field values contained spaces.</p></td><td><p>W-10830185, W-10824255</p></td></tr></tbody></table>

## March 14, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in Salesforce Connector in which objects containing boolean fields without set default values did not return metadata.</p></td><td><p>W-10808550</p></td></tr></tbody></table>

## March 9, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in Salesforce Connector in which remaining access tokens were not refreshed in the <strong>Session Management</strong> page after deleting an access token.</p></td><td><p>W-10718676</p></td></tr></tbody></table>

## March 2, 2022

### What’s New

- The **Get Organization by ID** action is now available for Zendesk Connector. This action returns
  an organization based on specified ID search criteria.

## February 21, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in NetSuite Connector in which triggers with the <strong>Type of Record</strong> field set to <code>NON_INVENTORY_SALE_ITEM</code> returned data from other record types.</p></td><td><p>W-10674134</p></td></tr></tbody></table>

## February 7, 2022

### What’s New

- In Stripe Connector, in the **Create Product** action, the **Images** field is now available. This
  field enables you to add the URL of to up to eight images that are then attached to the action.

- In the QuickBooks Connector, the following fields are now available in the **Create Invoice**
  action:

  - **Transaction Tax Code**

  - **Item Tax Code**

## January 27, 2022

### What’s New

- The Date Time picker is now available. You can either **Pick from Calendar** or **Search Data
  Pills** in fields with the data type `date` or `time`. The date picker uses the time zone set for
  your Composer organization settings by default.

- The **Flow Details** page now shows the **Created on** and **Last Modified** dates in the time
  zone set for Composer organiation.

- When an error occurs, if there is additional information about the error, you can click the **More
  details** link in the error message. In the **Error** window, you can troubleshoot the issue or
  copy the **Trace ID** to provide to support. You can also click the **Contact MuleSoft Support
  Team** button to contact support directly.

## January 25, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>The <strong>Update row</strong> action in Google Sheets Connector did not accept a data pill as an input for the <strong>Row number</strong> field.</p></td><td><p>COCN-910</p></td></tr></tbody></table>

## January 19, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded library dependencies.</p></td><td><p>COCN-873</p></td></tr></tbody></table>

## January 13, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Upgraded library dependencies.</p></td><td><p>COCN-894</p></td></tr></tbody></table>

## January 7, 2022

### What’s New

- MuleSoft Composer for Salesforce now supports the `list of strings` data pill. You can now type
  characters, dates, booleans, or numbers into a field and a list of matching strings is returned in
  a dropdown.

## January 5, 2022

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed the issue in which NetSuite Connector’s metadata resolution fails and produces an empty error message. The error no longer occurs.</p></td><td><p>COCN-875</p></td></tr></tbody></table>

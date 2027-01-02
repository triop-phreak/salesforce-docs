---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0c113d931d7c0a16af8c1b580f8087c5c56d913fb4ce82acd5b3918966f49d33
title: Release Notes for MuleSoft Composer for Salesforce - 2021
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/composer-salesforce/ms_composer_release_notes_2021.md
canonical_url: https://docs.mulesoft.com/composer-salesforce/ms_composer_release_notes_2021
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7d65b876627e9be67c8c2f863fb421c81d909bc1d70ecbab2cd7dc56e21b5d3b
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
---
product: Composer for Salesforce
---

# Release Notes for MuleSoft Composer for Salesforce - 2021

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use MuleSoft Composer for Salesforce to build connected experiences faster. You don’t need to wait
for development resources to unlock data, integrate apps, and automate business processes that
create real customer value.

New versions are automatically available once they are released; you don’t need to perform any tasks
to move to the new version.

See
[Known Issues and Limitations for MuleSoft Composer for Salesforce](https://docs.mulesoft.com/composer-salesforce/ms_composer_release_notes_ki)
for a list of known issues and limitations by date.

## December 21, 2021

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed an issue in Asana Connector in which an error appeared when establishing a connection between Asana and Composer.</p></td><td><p>SE-12452</p></td></tr></tbody></table>

## December 16, 2021

### What’s New

- In Google Sheets Connector, when using the Create/Update Row action, you can now transfer multiple
  rows of data.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Previously, in Google Sheets Connector when Google Sheets was the trigger, all output fields were returned as <code>text</code> regardless of the assigned data type (for example, <code>int</code> or <code>bool</code>). As a result, if you attempted to map the trigger data pills to non-text fields in the action, you encountered an error. Now, trigger fields retain their original data types and you can map them appropriately in subsequent actions.</p></td><td><p>SE-227701, COCN-575</p></td></tr><tr><td><p>Fixed an issue in Google Sheets Connector in which metadata from a document containing a space failed.</p></td><td><p>COCN-742</p></td></tr><tr><td><p>Upgraded library dependencies.</p></td><td></td></tr></tbody></table>

## December 9, 2021

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed metadata pagination issues in Xero Connector.</p></td><td><p>CSCA-1106</p></td></tr><tr><td><p>Fixed failing sample data requests for the <strong>Get contact by ID</strong> and <strong>Search contacts</strong> actions in Xero Connector.</p></td><td><p>CSCA-1044</p></td></tr><tr><td><p>Fixed the field labels in Xero Connector to match the corresponding field names in the Xero APIs.</p></td><td><p>CSCA-1043</p></td></tr><tr><td><p>Fixed field labels in Xero Connector.</p></td><td><p>CSCA-1040</p></td></tr></tbody></table>

## December 2, 2021

### What’s New

- NetSuite Connector now supports the **Job** record type.

- The NetSuite connector now supports the **External** value in the **ID Type** field for the
  **Update Record** action.

- The NetSuite connector now supports **ID Type** values for the **Delete Record** action.

- The NetSuite connector now supports the **Assembly Item** record type.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>When some metadata subcategories are empty, metadata can be refreshed in the flow.</p></td><td><p>SE-23496</p></td></tr><tr><td><p>Fixed the issue when processing custom fields with empty values.</p></td><td><p>SE-23068</p></td></tr><tr><td><p>The NetSuite XML request no longer requires the runServerSuiteScriptAndTriggerWorkflows flag.</p></td><td><p>SE-22758</p></td></tr><tr><td><p>Fixed the issue when processing date/time custom fields.</p></td><td><p>COCN-735</p></td></tr></tbody></table>

## December 1, 2021

### What’s New

- Jira Connector now supports spaces in input fields for all operations.

- Actions in Jira Connector now support the `Comment` field.

## November 23, 2021

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>When adding a For Each block to a flow control in Salesforce Connector, the For Each block shows the object label name instead of the object API name.</p></td><td><p>COCN-745</p></td></tr></tbody></table>

## November 8, 2021

### What’s New

- MuleSoft Composer for Salesforce now enables you to repair a lost OAuth connection by issuing
  refresh tokens that do not require you to reconnect.

## November 4, 2021

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>On the action card in the Jira connector, the <strong>Summary</strong> field now appears under the <strong>Priority</strong> field.</p></td><td><p>CSCA-1055</p></td></tr></tbody></table>

## October 28, 2021

### What’s New

- On the **Composer Flows** page, if a flow fails to execute, a detailed error message now appears
  to help you troubleshoot the issue.

- You can now connect to a new system: Zuora.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## October 27, 2021

### What’s New

- Restrictions for mapping a list of objects have been lifted in the connectors. You can now map any
  top-level field, not just fields coming from the list of objects you’ve selected.

## October 21, 2021

### What’s New

- You can now create and edit your custom expressions in actions with the **Custom Expression
  Editor** window that appears when selecting 'fx' from the menu.

## October 20, 2021

### What’s New

- Stripe Connector now supports a new action, **Create Product**, and a new trigger, **New Refund**.

## October 14, 2021

### What’s New

- You can now connect a new system: QuickBooks Online.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## October 7, 2021

### What’s New

- You can now connect to a new system: Zendesk.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>If you encounter an error while testing, instructions and a link now appear in the <strong>Test stopped unexpectedly</strong> window to download the debugging information file and to contact support.</p></td><td><p>CAPO-364</p></td></tr></tbody></table>

## September 27, 2021

### What’s New

- NetSuite Connector now allows users to map values to custom picklists, using the named custom
  value, without the use of internal IDs.

## September 14, 2021

### What’s New

- MuleSoft Composer for Salesforce now supports the **Pick from Calendar** option for selecting
  values in date fields.

## September 9, 2021

### Fixed Issues

- You can now use drag-and-drop or a modal to rearrange cards on the Composer canvas.

<table><colgroup><col> <col></colgroup><tbody><tr><td><p>Issue</p></td><td><p>ID</p></td></tr><tr><td><p>Fixed issue that occurred when updating or creating 500 contact records for a service organization in Salesforce Connector, a portion of the records did not process.</p></td><td><p>COCN-446</p></td></tr><tr><td><p>Fixed issue that occurred when using <strong>Create Record</strong> action in Salesforce Connector on an <strong>Invoice</strong> object, the <strong>Invoice</strong> fields were not available.</p></td><td><p>COCN-530</p></td></tr></tbody></table>

## September 8, 2021

### What’s New

- Workday Connector now supports the Workday R1.2021 version.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>Fixed issues with validation errors.</p></td><td><p>COCN-43, COCN-37</p></td></tr><tr><td><p>Fixed issue that caused the <strong>Reason</strong> field to be invisible.</p></td><td><p>COCN-600</p></td></tr></tbody></table>

## September 2, 2021

### What’s New

- Slack Connector now supports markdown for text formatting.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>When using the <strong>Create Message</strong> action in a workspace that contains more than 10,000 channels, selecting the channel name no longer fails.</p></td><td><p>COCN-512</p></td></tr></tbody></table>

## August 30, 2021

### What’s New

- NetSuite Connector now supports NetSuite Financial objects. To support this feature, new record
  types are now available.

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue</th><th>ID</th></tr></thead><tbody><tr><td><p>In Slack Connector, when you connect to a workspace that contains hundreds of channels, selecting the channel name no longer fails during the <strong>Create message</strong> action.</p></td><td><p>COCN-539</p></td></tr></tbody></table>

## August 17, 2021

### What’s New

- When testing a step in a flow in which a list is returned, the maximum number of items in that
  list is five.

## August 11, 2021

### What’s New

- Previously, when testing a flow, testing automatically ended after five minutes if not halted by
  an error or manually terminated. The test duration has been updated to ten minutes.

- The following Jira connector triggers and actions were renamed:

  - Triggers

    - **Update issue** to **Update issue with Custom Fields**

    - **New issue** to **New issue with Custom Fields**

  - Action: **Update/edit issue** to **Update issue with Custom Fields**

- The Jira connector now supports the following triggers and actions:

  - Triggers

    - **Updated issue with Standard Fields only**

    - **New issue with Standard Fields only**

  - Action: **Update issue with Standard Fields only**

- Xero Connector now supports the **Contact persons** field in the **Create or update contact**
  action.

## August 6, 2021

### What’s New

- Xero Connector now supports the **Create or update invoice** action. Additionally, the **Contact
  persons** field is now supported in the **Create or update contact** action.

## July 22, 2021

### What’s New

- You can now use drag-and-drop or a modal to rearrange cards on the Composer canvas.

## July 15, 2021

### What’s New

- The **Get records** action is now available for NetSuite Connector. This action returns a list of
  NetSuite records based on specified criteria and enables custom search.

## July 19, 2021

### What’s New

- You can now connect to a new system: ServiceNow.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## July 15, 2021

### What’s New

- The **Get records** action is now available for NetSuite Connector. This action returns a list of
  NetSuite records based on specified criteria and enables custom search.

## July 8, 2021

### What’s New

- You can now connect to a new system: Xero.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

- The following triggers are now available in Google Sheets Connector:

  - New row in sheet

  - Updated row in sheet

  - New spreadsheet

## June 4, 2021

### What’s New

- You can now connect to a new system: Microsoft Teams.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## July 1, 2021

### What’s New

- You can now connect to a new system: Jira.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

- The NetSuite connector now supports Custom Record Types for actions and triggers.

## June 4, 2021

### What’s New

- You can now connect to a new system: Microsoft Teams.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## June 2, 2021

### What’s New

- You can now connect to the following systems: Asana and Twilio.

  See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## May 19, 2021

### What’s New

You can now connect to a new system: Stripe.

\+ See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

## May 6, 2021

### What’s New

You can now expand all cards or collapse all cards on the canvas using the **Expand all** or the
**Collapse all** button.

## April 13, 2021

### What’s New

You can now connect to the following systems: Slack and NetSuite.

See [the product documentation](https://docs.mulesoft.com/composer-salesforce/ms_composer_reference) for details about each connector.

- The user interface for creating a connection is easier to understand.

## March 25, 2021

### What’s New

You can delete and replace a trigger step in any unactivated flow.

## March 15, 2021

MuleSoft Composer for Salesforce is generally available.

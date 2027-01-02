---
product: Composer for Salesforce
---

# Release Notes for MuleSoft Composer for Salesforce - 2024

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Use MuleSoft Composer for Salesforce to build connected experiences faster. You don’t need to wait
for development resources to unlock data, integrate apps, and automate business processes that
create real customer value.

New versions are automatically available once they are released; you don’t need to perform any tasks
to move to the new version.

See
[Known Issues and Limitations for MuleSoft Composer for Salesforce](ms_composer_release_notes_ki)
for a list of known issues and limitations by date.

## July 9, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>In Workday Connector, testing a flow that has an error handler containing a Workday connection no longer gets stuck in the processing status and incorrectly fails with the <code>Test failed because of external errors. Please try again.</code> error.</p></td><td><p>W-15239656</p></td></tr></tbody></table>

## May 17, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>NetSuite Connector no longer fails to retrieve custom values in an Inventory record.</p></td><td><p>W-15138793</p></td></tr><tr><td><p>In NetSuite Connector, the <strong>Get Records</strong> action now returns the correct <code>Internal ID</code> for values in fields containing multiple picklists.</p></td><td><p>W-15194262</p></td></tr></tbody></table>

## March 21, 2024

### What’s New

- You can now view descriptions of connector actions and triggers directly under their respective
  names.

## March 15, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>After an access token expires, Salesforce Marketing Cloud Connector now properly refreshes the access token.</p></td><td><p>W-14979479</p></td></tr></tbody></table>

## March 11, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>In Jira Connector, you can now create new connections in Composer as intended.</p></td><td><p>W-15070963</p></td></tr></tbody></table>

## February 28, 2024

### Fixed Issues

<table><colgroup><col> <col></colgroup><thead><tr><th>Issue Resolution</th><th>ID</th></tr></thead><tbody><tr><td><p>Microsoft Dynamics 365 Business Central Connector no longer incorrectly fails with an <code>Invalid Connection</code> error when creating a connection.</p></td><td><p>W-14824218</p></td></tr></tbody></table>

## January 9, 2024

### What’s New

- For triggers in the following connectors, the **Polling Frequency** field is now required:

  - Microsoft Dynamics 365 Business Central

  - Workday

  - Xero

    This field enables you to select how often Composer makes a request to the underling system API
    to look for changes to records in active flows.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fd0a6403dbab7d93fed587fc0fb7eac65966b21f840bc5952b034395be31a473
title: SAP Concur Connector 4.2 Reference
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sap-concur-connector/latest/sap-concur-connector-reference.md
canonical_url: https://docs.mulesoft.com/sap-concur-connector/latest/sap-concur-connector-reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f4eb14e4ad3a353400cb0f47ed868caf9f5b832123ac8fdccf96768a2e858c63
description: MuleSoft Documentation Site
products:
  - SAP Concur Connector
release: "4.2"
latest: true
---
---
product: SAP Concur Connector
version: 4.2
is-latest-version: true
---

# SAP Concur Connector 4.2 Reference

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for SAP Concur (Concur Connector) is a SaaS provider from SAP for integrated
travel and expense management solutions.

Release Notes:
[SAP Concur Connector Release Notes](https://docs.mulesoft.com/release-notes/connector/sap-concur-connector-release-notes-mule-4)

## Default Configuration

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Name</p></td><td><p>String</p></td><td><p>Name for this configuration. Connectors reference the configuration with this name.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Connection</p></td><td><div><div><p>config_connection, Connection</p></div></div></td><td><p>The connection types that can be provided to this configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>host</p></td><td><div><div><p>String</p></div></div></td><td><p>Host for consuming API</p></td><td><p>sandbox.api.sap.com</p></td><td></td></tr><tr><td><p>port</p></td><td><div><div><p>String</p></div></div></td><td><p>Port for consuming API</p></td><td><p>443</p></td><td></td></tr><tr><td><p>basePath</p></td><td><div><div><p>String</p></div></div></td><td><p>Basepath for consuming API</p></td><td><p>/concur/api</p></td><td></td></tr><tr><td><p>protocol</p></td><td><div><div><p>String</p></div></div></td><td><p>Protocol for consuming API</p></td><td><p>HTTPS</p></td><td></td></tr><tr><td><p>Proxy Config Reference</p></td><td><div><div><p>String</p></div></div></td><td><p>Config reference of the proxy used for HTTP calls.</p></td><td></td><td></td></tr><tr><td><p>authorization</p></td><td><div><div><p>String</p></div></div></td><td><p><code>'Bearer ' + access token</code></p></td><td></td><td><p>x</p></td></tr><tr><td><p>Expiration Policy</p></td><td><div><div><p>ExpirationPolicy</p></div></div></td><td><p>Configures the minimum amount of time that a dynamic configuration instance can remain idle before the runtime considers it eligible for expiration. This doesn’t mean the platform expires an eligible instance. The runtime purges instances as it sees fit.</p></td><td></td><td></td></tr></tbody></table>

## Operations

- Create Entry Attendee Association

- Create Attendee (Deprecated)

- Create Expense Entry

- Create Expense Itemization

- Create List Item (Deprecated)

- Create Payment Request

- Create Purchase Order

- Create Quick Expense (Decommissioned)

- Create Receipt Image

- Create Report

- Create Request (Decommissioned)

- Create Vendors

- Delete Entry Attendee Association

- Delete Expense Entry (Deprecated)

- Delete Expense Itemization (Deprecated)

- Delete List Item (Deprecated)

- Delete Quick Expense (Decommissioned)

- Delete Receipt Image

- Delete Vendor

- Get Allocation

- Get Allocations

- Get Attendee (Deprecated)

- Get Attendee Type (Deprecated)

- Get Attendee Types (Deprecated)

- Get Attendees (Deprecated)

- Get Digital Tax Invoice

- Get Digital Tax Invoices

- Get Entry Attendee Association

- Get Entry Attendee Associations

- Get Expense Entries

- Get Expense Entry

- Get Expense Group Configuration (Deprecated)

- Get Expense Group Configurations (Deprecated)

- Get Expense Itemization

- Get Expense Itemizations

- Get Invoices

- Get List Item (Deprecated)

- Get List Items (Deprecated)

- Get Location (Deprecated)

- Get Locations (Deprecated)

- Get Payment Request

- Get Payment Request Digest

- Get Payment Request Digests

- Get Purchase Order

- Get Quick Expense (Decommissioned)

- Get Quick Expenses (Decommissioned)

- Get Receipt Image

- Get Receipt Images

- Get Report

- Get Reports

- Get Request (Decommissioned)

- Get Request Group Configurations (Decommissioned)

- Get Requests (Decommissioned)

- Get Users (Decommissioned)

- Get Vendors

- Recall Request (Decommissioned)

- Submit Request (Decommissioned)

- Update Attendee (Deprecated)

- Update Attendee Type (Deprecated)

- Update Digital Tax Invoice

- Update Entry Attendee Association

- Update Expense Entry

- Update Expense Itemization

- Update Invoices

- Update List Item (Deprecated)

- Update Payment Request

- Update Purchase Order

- Update Quick Expense (Decommissioned)

- Update Report

- Update Request (Decommissioned)

- Update Vendors

## Append Receipt Image

`<sapconcur-connector:append-receipt-image>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Append Receipt Image Request Data</p></td><td><div><div><p>String</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the receipt image to delete</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Entry Attendee Association

`<sapconcur-connector:create-entry-attendee-association>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Entry Attendee Association Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns this entry-attendee association. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Attendee (Deprecated)

`<sapconcur-connector:create-attendee>`

> [!NOTE] This operation uses the SAP Concur Attendees v3 API, which SAP deprecated on July 1, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Attendee Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who added the attendee to an expense. The user who is performing this API request must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Expense Entry

`<sapconcur-connector:create-expense-entry>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Expense Entry Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the entries. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Expense Itemization

`<sapconcur-connector:create-expense-itemization>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Expense Itemization Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the itemizations. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create List Item (Deprecated)

`<sapconcur-connector:create-list-item>`

> [!NOTE] This operation uses the SAP Concur List v3 / List Item v3 API, which SAP deprecated on
> April 16, 2021.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create List Item Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Payment Request

`<sapconcur-connector:create-payment-request>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Payment Request Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Purchase Order

`<sapconcur-connector:create-purchase-order>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Purchase Order Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Quick Expense (Decommissioned)

`<sapconcur-connector:create-quick-expense>`

> [!NOTE] This operation uses the SAP Concur Quick Expense v3.0 API, which SAP has decommissioned.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Quick Expense Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Receipt Image

`<sapconcur-connector:create-receipt-image>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Receipt Image Request Data</p></td><td><div><div><p>String</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Report

`<sapconcur-connector:create-report>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Report Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional.Login ID for the Report Owner.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Request (Decommissioned)

`<sapconcur-connector:create-request>`

> [!NOTE] This operation uses the SAP Concur Travel Request v3.1 API, which SAP is decommissioning
> on November 3, 2026.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Request Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Do Submit</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Trigger a submit action upon a successfull save operation</p></td><td></td><td></td></tr><tr><td><p>Force Submit</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Force the submit operation even if non-blocking functional exceptions were to be raised on request creation or update operation.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Create Vendors

`<sapconcur-connector:create-vendors>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Create Vendors Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Delete Entry Attendee Association

`<sapconcur-connector:delete-entry-attendee-association>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns this entry-attendee association. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the entry-attendee association to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Delete Expense Entry (Deprecated)

`<sapconcur-connector:delete-expense-entry>`

> [!NOTE] This operation uses the SAP Concur Expense v3 DELETE API, which SAP deprecated on June
> 26, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the entries. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the expense entry to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Delete Expense Itemization (Deprecated)

`<sapconcur-connector:delete-expense-itemization>`

> [!NOTE] This operation uses the SAP Concur Expense v3 DELETE API, which SAP deprecated on June
> 26, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the itemizations. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the expense itemization to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Delete List Item (Deprecated)

`<sapconcur-connector:delete-list-item>`

> [!NOTE] This operation uses the SAP Concur List v3 / List Item v3 API, which SAP deprecated on
> April 16, 2021.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>List Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier ofList associated with a listitem to be deleted</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier ofListitem to delete</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Content Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies the format of the transferred data.</p></td><td><p><code>application/json</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Delete Quick Expense (Decommissioned)

`<sapconcur-connector:delete-quick-expense>`

> [!NOTE] This operation uses the SAP Concur Quick Expense v3.0 API, which SAP has decommissioned.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the quick expense to be deleted.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Delete Receipt Image

`<sapconcur-connector:delete-receipt-image>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the receipt image to delete</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Delete Vendor

`<sapconcur-connector:delete-vendor>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Vendor Code</p></td><td><div><div><p>String</p></div></div></td><td><p>Vendor Code to be deleted</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Address Code</p></td><td><div><div><p>String</p></div></div></td><td><p>Address Code to be deleted</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Allocation

`<sapconcur-connector:get-allocation>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the allocation. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier for the allocation.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Allocations

`<sapconcur-connector:get-allocations>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return. The default is 25 and the maximum is 100.</p></td><td></td><td></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Report Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier for the report as it appears in the Concur Expense UI. Format: A variable-length string. Maximum length: 32 characters.</p></td><td></td><td></td></tr><tr><td><p>Entry Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier for the expense entry.</p></td><td></td><td></td></tr><tr><td><p>Itemization Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier for the expense itemization.</p></td><td></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the allocation. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Attendee (Deprecated)

`<sapconcur-connector:get-attendee>`

> [!NOTE] This operation uses the SAP Concur Attendees v3 API, which SAP deprecated on July 1, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who added the attendee to an expense. The user who is performing this API request must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Attendee Type (Deprecated)

`<sapconcur-connector:get-attendee-type>`

> [!NOTE] This operation uses the SAP Concur Attendee Types v3 API, which SAP deprecated on July
> 1, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the attendee type.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Attendee Types (Deprecated)

`<sapconcur-connector:get-attendee-types>`

> [!NOTE] This operation uses the SAP Concur Attendee Types v3 API, which SAP deprecated on July
> 1, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return. Default value: 25</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Attendees (Deprecated)

`<sapconcur-connector:get-attendees>`

> [!NOTE] This operation uses the SAP Concur Attendees v3 API, which SAP deprecated on July 1, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>External Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The external ID of an attendee. By entering a value for this parameter, you can limit the results to the attendees who match the specified external ID. Up to 10 comma-separated external IDs may be specified.</p></td><td></td><td></td></tr><tr><td><p>Attendee Type Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of an attendee type. By entering a value for this parameter, you can limit the results to the attendees who match the specified type.</p></td><td></td><td></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return. Default value: 25</p></td><td></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who added the attendee to an expense. The user who is performing this API request must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Digital Tax Invoice

`<sapconcur-connector:get-digital-tax-invoice>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the digital tax invoice to update.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Digital Tax Invoices

`<sapconcur-connector:get-digital-tax-invoices>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return. Default value: 25</p></td><td></td><td></td></tr><tr><td><p>Modifiedafter</p></td><td><div><div><p>String</p></div></div></td><td><p>A modification date for the queue record; this parameter can be used to limit the results of the GET request to the queue items that have been added sinceLast time the validation company queried the queue. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Entry Attendee Association

`<sapconcur-connector:get-entry-attendee-association>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns this entry-attendee association. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the entry-attendee association to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Entry Attendee Associations

`<sapconcur-connector:get-entry-attendee-associations>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Entry Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the entry for which to retrieve entry-attendee associations.</p></td><td></td><td></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return. Default value: 25</p></td><td></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns this entry-attendee association. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Expense Entries

`<sapconcur-connector:get-expense-entries>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Report Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The report ID of the entries to be retrieved. Format: An alpha-numeric GUID string.</p></td><td></td><td></td></tr><tr><td><p>Payment Type Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the payment type of the entries to be retrieved.</p></td><td></td><td></td></tr><tr><td><p>Batch Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The batch ID for the entries to be retrieved. The batch ID identifies the batch that contains the report payee associated with the entries. Use the GET Payment Batch function to learn the Payment Type ID for the desired Payment Type.</p></td><td></td><td></td></tr><tr><td><p>Is Billable</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether the operation retrieves entries that are billable. Format: true or false</p></td><td></td><td></td></tr><tr><td><p>Attendee Type Code</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the attendee type for the entries to be retrieved.</p></td><td></td><td></td></tr><tr><td><p>Has Attendees</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether the operation retrieves entries that have attendees. Format: true or false</p></td><td></td><td></td></tr><tr><td><p>Has Vat</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines whether the operation retrieves entries that have VAT details. Format: true or false</p></td><td></td><td></td></tr><tr><td><p>Expense Type Code</p></td><td><div><div><p>String</p></div></div></td><td><p>The code for the expense type for the entries to be retrieved.</p></td><td></td><td></td></tr><tr><td><p>Attendee Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The attendee associated with the entries to be retrieved.</p></td><td></td><td></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return. Default value: 25</p></td><td></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the entries. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Expense Entry

`<sapconcur-connector:get-expense-entry>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the entries. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the expense entry to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Expense Group Configuration (Deprecated)

`<sapconcur-connector:get-expense-group-configuration>`

> [!NOTE] This operation uses the SAP Concur Expense Group Configurations v3 API, which SAP
> deprecated on June 26, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user associated with this expense group configuration. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the expense group configuration.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Expense Group Configurations (Deprecated)

`<sapconcur-connector:get-expense-group-configurations>`

> [!NOTE] This operation uses the SAP Concur Expense Group Configurations v3 API, which SAP
> deprecated on June 26, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user associated with this expense group configuration. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return Default value: 10</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Expense Itemization

`<sapconcur-connector:get-expense-itemization>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the itemizations. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the expense itemization to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Expense Itemizations

`<sapconcur-connector:get-expense-itemizations>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Report Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The report ID of the itemizations to be retrieved. Format: An alpha-numeric string</p></td><td></td><td></td></tr><tr><td><p>Entry Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The entry ID for the itemizations to be retrieved.</p></td><td></td><td></td></tr><tr><td><p>Expense Type Code</p></td><td><div><div><p>String</p></div></div></td><td><p>The expense type code for the itemizations to be retrieved.</p></td><td></td><td></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return. Default value: 25</p></td><td></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the itemizations. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Invoices

`<sapconcur-connector:get-invoices>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of invoices to retrieve. Maximum value: 1000</p></td><td></td><td></td></tr><tr><td><p>Modifiedafter</p></td><td><div><div><p>String</p></div></div></td><td><p>A parameter that can be used to limit the results to invoices modified after the specified date.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get List Item (Deprecated)

`<sapconcur-connector:get-list-item>`

> [!NOTE] This operation uses the SAP Concur List v3 / List Item v3 API, which SAP deprecated on
> April 16, 2021.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>List Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier forList this item is a member.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier ofListitem to delete</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get List Items (Deprecated)

`<sapconcur-connector:get-list-items>`

> [!NOTE] This operation uses the SAP Concur List v3 / List Item v3 API, which SAP deprecated on
> April 16, 2021.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return. The default is 25 and the maximum is 100.</p></td><td></td><td></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>The start of the page offset. The default is from the beginning.</p></td><td></td><td></td></tr><tr><td><p>List Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier forList this item is a member.</p></td><td></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of ListItem, otherwise pass null. Text Max length: 64.</p></td><td></td><td></td></tr><tr><td><p>Parent Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier of this item’s parent. Is empty when there is no parent.</p></td><td></td><td></td></tr><tr><td><p>Level1code</p></td><td><div><div><p>String</p></div></div></td><td><p>The item code for the first level ofList. All lists have at least a Level1Code. Text maximum 32 characters</p></td><td></td><td></td></tr><tr><td><p>Level2code</p></td><td><div><div><p>String</p></div></div></td><td><p>The item code for the second level ofList. Empty when this level doesn’t exist inList. Text maximum 32 characters</p></td><td></td><td></td></tr><tr><td><p>Level3code</p></td><td><div><div><p>String</p></div></div></td><td><p>The item code for the third level ofList. Empty when this level doesn’t exist inList. Text maximum 32 characters</p></td><td></td><td></td></tr><tr><td><p>Level4code</p></td><td><div><div><p>String</p></div></div></td><td><p>The item code for the fourth level ofList. Empty when this level doesn’t exist inList. Text maximum 32 characters</p></td><td></td><td></td></tr><tr><td><p>Level5code</p></td><td><div><div><p>String</p></div></div></td><td><p>The item code for the fifth level ofList. Empty when this level doesn’t exist inList. Text maximum 32 characters</p></td><td></td><td></td></tr><tr><td><p>Level6code</p></td><td><div><div><p>String</p></div></div></td><td><p>The item code for the sixth level ofList. Empty when this level doesn’t exist inList. Text maximum 32 characters</p></td><td></td><td></td></tr><tr><td><p>Level7code</p></td><td><div><div><p>String</p></div></div></td><td><p>The item code for the seventh level ofList. Empty when this level doesn’t exist inList. Text maximum 32 characters</p></td><td></td><td></td></tr><tr><td><p>Level8code</p></td><td><div><div><p>String</p></div></div></td><td><p>The item code for the eighth level ofList. Empty when this level doesn’t exist inList. Text maximum 32 characters</p></td><td></td><td></td></tr><tr><td><p>Level9code</p></td><td><div><div><p>String</p></div></div></td><td><p>The item code for the ninth level ofList. Empty when this level doesn’t exist inList. Text maximum 32 characters</p></td><td></td><td></td></tr><tr><td><p>Level10code</p></td><td><div><div><p>String</p></div></div></td><td><p>The item code for the tenth level ofList. Empty when this level doesn’t exist inList. Text maximum 32 characters</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Location (Deprecated)

`<sapconcur-connector:get-location>`

> [!NOTE] This operation uses the SAP Concur Locations v3 API, which SAP deprecated on October
> 10, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID ofLocation.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Locations (Deprecated)

`<sapconcur-connector:get-locations>`

> [!NOTE] This operation uses the SAP Concur Locations v3 API, which SAP deprecated on October
> 10, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return. Default value: 25</p></td><td></td><td></td></tr><tr><td><p>Name</p></td><td><div><div><p>String</p></div></div></td><td><p>A common name associated with location, otherwise pass null. This name can be a location description such as a neighborhood (SoHo), a landmark (Statue of Liberty), or a city name (New York).</p></td><td></td><td></td></tr><tr><td><p>City</p></td><td><div><div><p>String</p></div></div></td><td><p>The city name ofLocation.</p></td><td></td><td></td></tr><tr><td><p>Country Subdivision</p></td><td><div><div><p>String</p></div></div></td><td><p>The &lt;a target="_blank" href="http://en.wikipedia.org/wiki/ISO_3166-2"&gt;ISO 3166-2:2007 country subdivision code&lt;/a&gt; forLocation. Example: US-WA</p></td><td></td><td></td></tr><tr><td><p>Country</p></td><td><div><div><p>String</p></div></div></td><td><p>The 2-letter &lt;a target="_blank" href="http://en.wikipedia.org/wiki/ISO_3166-1_alpha-2"&gt;ISO 3166-1 country code&lt;/a&gt; forLocation. Example: United States is US</p></td><td></td><td></td></tr><tr><td><p>Administrative Region</p></td><td><div><div><p>String</p></div></div></td><td><p>The administrative region ofLocation. An administrative region is a government unit, such as a county, that contains one or more cities.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Payment Request

`<sapconcur-connector:get-payment-request>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Payment Request ID.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Payment Request Digest

`<sapconcur-connector:get-payment-request-digest>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The payment request ID</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Payment Request Digests

`<sapconcur-connector:get-payment-request-digests>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>The start of the page offset.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return (default 1000).</p></td><td></td><td></td></tr><tr><td><p>Approval Status</p></td><td><div><div><p>String</p></div></div></td><td><p>A code representing a Payment Request Approval Status. Use GET /invoice/localizeddata to get the available approval status codes.</p></td><td></td><td></td></tr><tr><td><p>Payment Status</p></td><td><div><div><p>String</p></div></div></td><td><p>A code representing a Payment Request Payment Status. Use GET /invoice/localizeddata to get the available payment status codes</p></td><td></td><td></td></tr><tr><td><p>Vendor Invoice Number</p></td><td><div><div><p>String</p></div></div></td><td><p>Vendor invoice number tied to invoice.</p></td><td></td><td></td></tr><tr><td><p>Create Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The payment request create date is before this date. Format: YYYY-MM-DD.</p></td><td></td><td></td></tr><tr><td><p>Create Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The payment request create date is after this date. Format: YYYY-MM-DD.</p></td><td></td><td></td></tr><tr><td><p>User Defined Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The payment request user defined date is before this date. Format: YYYY-MM-DD.</p></td><td></td><td></td></tr><tr><td><p>User Defined Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The payment request user defined date is after this date. Format: YYYY-MM-DD.</p></td><td></td><td></td></tr><tr><td><p>Submit Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The payment request submit date is before this date. Format: YYYY-MM-DD.</p></td><td></td><td></td></tr><tr><td><p>Submit Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The payment request submit date is after this date. Format: YYYY-MM-DD.</p></td><td></td><td></td></tr><tr><td><p>Paid Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The payment request paid date is before this date. Format: YYYY-MM-DD.</p></td><td></td><td></td></tr><tr><td><p>Paid Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The payment request paid date is after this date. Format: YYYY-MM-DD.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Purchase Order

`<sapconcur-connector:get-purchase-order>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The identifier for the purchase order.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Quick Expense (Decommissioned)

`<sapconcur-connector:get-quick-expense>`

> [!NOTE] This operation uses the SAP Concur Quick Expense v3.0 API, which SAP has decommissioned.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the quick expense to be deleted.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Quick Expenses (Decommissioned)

`<sapconcur-connector:get-quick-expenses>`

> [!NOTE] This operation uses the SAP Concur Quick Expense v3.0 API, which SAP has decommissioned.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>The start of the page offset.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return (default 25).</p></td><td></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Receipt Image

`<sapconcur-connector:get-receipt-image>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>ID of the receipt image to delete</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Receipt Images

`<sapconcur-connector:get-receipt-images>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting page offset</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return (default 25)</p></td><td></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Report

`<sapconcur-connector:get-report>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional.Login ID of the report owner(s) to use when searching for reports. If the value is set to LoginID, reports for the report owner with this login ID value are returned. If the value is set to ALL, reports for all report owners are returned. If this parameter is not specified, reports for the OAuth Consumer are returned. The access token owner (OAuth Consumer) must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier for the report.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Reports

`<sapconcur-connector:get-reports>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting page offset</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return (default 25)</p></td><td></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional.Login ID of the report owner(s) to use when searching for reports. If the value is set to LoginID, reports for the report owner with this login ID value are returned. If the value is set to ALL, reports for all report owners are returned. If this parameter is not specified, reports for the OAuth Consumer are returned. The access token owner (OAuth Consumer) must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Approval Status Code</p></td><td><div><div><p>String</p></div></div></td><td><p>The status code for the Approval Status. The values can include Concur Expense standard codes or custom codes. The Concur Expense standard code values are: A_AAFH - Report submission triggered an anomaly and fraud check; A_ACCO - Report is pending reviews; A_APPR - Report has been approved; A_EXTV - Report is pending external validation; A_FILE - Report has been submitted; A_NOTF - Report has not been submitted; A_PBDG - Report approval is pending Budget approval; A_PECO - Report approval is pending Cost object approval; A_PEND - Report is pending manager approval; A_PVAL - Report is pending prepayment validation; A_RESU - Report needs to be resubmitted; A_RHLD - Report submission is pending receipt images; A_TEXP - Report expired in approval queue. For custom codes, contact Concur Developer Support.</p></td><td></td><td></td></tr><tr><td><p>Payment Status Code</p></td><td><div><div><p>String</p></div></div></td><td><p>The payment status code for the report. The values can include Concur Expense standard codes or custom codes. The Concur Expense standard code values are: P_HOLD - Report payment is on hold; P_NOTP - Report has not been paid; P_PAID - Report has been paid; P_PAYC - Payment is confirmed. Some or all of the report expenses have been paid; P_PROC - Report is in process to be paid. For custom codes, contact Concur Developer Support.</p></td><td></td><td></td></tr><tr><td><p>Currency Code</p></td><td><div><div><p>String</p></div></div></td><td><p>The 3-letter ISO 4217 currency code for the report currency. Example: USD.</p></td><td></td><td></td></tr><tr><td><p>Payment Type</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier for the payment type that is the payment type for at least one expense entry in the report. Use PaymentTypeID from Response of GET Expense Group Configurations V3 to obtain valid payment types.</p></td><td></td><td></td></tr><tr><td><p>Reimbursement Method</p></td><td><div><div><p>String</p></div></div></td><td><p>The method the report owner is reimbursed. VALUES: ADPPAYR - ADP Payroll; APCHECK - AP (Company Check); CNQRPAY - Expense Pay; PMTSERV - Other Payment Service. NOTE: PAY_PAL is NOT supported.</p></td><td></td><td></td></tr><tr><td><p>Approver Login Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID for the report approver that is the current approver assigned to the report.</p></td><td></td><td></td></tr><tr><td><p>Expense Type Code</p></td><td><div><div><p>String</p></div></div></td><td><p>The expense type code that is the expense type for at least one expense entry in the report. Use ExpenseTypeCode from Response of GET Expense Group Configurations V3.</p></td><td></td><td></td></tr><tr><td><p>Attendee Type Code</p></td><td><div><div><p>String</p></div></div></td><td><p>The report contains expense entries that have attendees of the specified type.</p></td><td></td><td></td></tr><tr><td><p>Country Code</p></td><td><div><div><p>String</p></div></div></td><td><p>The report country. Maximum 2 characters. Format: The ISO 3166-1 alpha-2 country code. Example: United States is US.</p></td><td></td><td></td></tr><tr><td><p>Batch Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier for a payment batch where there is at least one report payee within the report. Use the BatchID from Response of GET Payment Batch List.</p></td><td></td><td></td></tr><tr><td><p>Vendor Name</p></td><td><div><div><p>String</p></div></div></td><td><p>The Vendor Description that is the vendor for at least one expense entry in the report.</p></td><td></td><td></td></tr><tr><td><p>Has Vat</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines if the report has at least one expense entry with VAT details. FORMAT: true or false.</p></td><td></td><td></td></tr><tr><td><p>Has Images</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines if the report has at least one expense entry with an entry image or if there is a report image for this report. FORMAT: true or false.</p></td><td></td><td></td></tr><tr><td><p>Has Attendees</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Determines if the report has at least one expense entry with an attendee. FORMAT: true or false.</p></td><td></td><td></td></tr><tr><td><p>Has Billable Expenses</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>The IsBillable flag for at least one expense entry in the report. FORMAT: true or false.</p></td><td></td><td></td></tr><tr><td><p>Is Test User</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>The report owner is a test user using the report for testing purposes in a non-production environment. FORMAT: true or false.</p></td><td></td><td></td></tr><tr><td><p>Expense Group Config Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier for the expense group configuration associated to the report’s expense group. Use the ID from the Response of the Expense Group Configurations V3.</p></td><td></td><td></td></tr><tr><td><p>Cost Object</p></td><td><div><div><p>String</p></div></div></td><td><p>List item code for an allocation field for at least allocation in the report.</p></td><td></td><td></td></tr><tr><td><p>Entry Transaction Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The entry transaction date for at least one expense entry in the report is before this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Entry Transaction Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The entry transaction date for at least one expense entry in the report is after this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Create Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report create date is before this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Create Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report create date is after this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>User Defined Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report user defined date is before this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>User Defined Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report user defined date is after this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Submit Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report submit date is before this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Submit Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report submit date is after this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Processing Payment Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report processing payment date is before this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Processing Payment Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report processing payment date is after this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Paid Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report paid date is before this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Paid Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report paid date is after this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Modified Date Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report modified date is before this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Modified Date After</p></td><td><div><div><p>Date</p></div></div></td><td><p>The report modified date is after this date. Format: YYYY-MM-DD</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Request (Decommissioned)

`<sapconcur-connector:get-request>`

> [!NOTE] This operation uses the SAP Concur Travel Request v3.1 API, which SAP is decommissioning
> on November 3, 2026.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Request ID.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Request Group Configurations (Decommissioned)

`<sapconcur-connector:get-request-group-configurations>`

> [!NOTE] This operation uses the SAP Concur Travel Request v3.1 API, which SAP is decommissioning
> on November 3, 2026.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting page offset</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>DeterminesNumber of records to return (default 10)</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Requests (Decommissioned)

`<sapconcur-connector:get-requests>`

> [!NOTE] This operation uses the SAP Concur Travel Request v3.1 API, which SAP is decommissioning
> on November 3, 2026.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting page offset</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return (default 100)</p></td><td></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns this Request. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Status</p></td><td><div><div><p>String</p></div></div></td><td><p>The Status search term specifies which travel request or approval status to return. If no Status value is sent, the default Status of Active is used.</p></td><td></td><td></td></tr><tr><td><p>Modified After</p></td><td><div><div><p>Date</p></div></div></td><td><p>Returns travel requests in which the associated dependents (header, entries, segments, allocations, attendees, comments) were modified after the specified date and time. This search term can be used along with other search terms to narrow the results. The date and time (if desired) should be in UTC. The format is: YYYY-MM-DDThh:mm:ss.</p></td><td></td><td></td></tr><tr><td><p>Modified Before</p></td><td><div><div><p>Date</p></div></div></td><td><p>Returns travel requests in which the associated dependents (header, entries, segments, allocations, attendees, comments) were modified before the specified date and time.This search term can be used along with other search terms to narrow the results. The date and time (if desired) should be in UTC. The format is: YYYY-MM-DDThh:mm:ss.</p></td><td></td><td></td></tr><tr><td><p>With Segment Types</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Pass true to populate the SegmentType field in the result.</p></td><td></td><td></td></tr><tr><td><p>With User Permissions</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Pass true to get the UserPermssions in the result.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Users (Decommissioned)

`<sapconcur-connector:get-users>`

> [!NOTE] This operation uses the SAP Concur Users v3.0 API, which SAP decommissioned on January
> 21, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Starting point of the next set of results, afterLimit specified inLimit field has been reached.</p></td><td></td><td></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>Number of records to return. Default value: 25. Maximum: 100.</p></td><td></td><td></td></tr><tr><td><p>Primary Email</p></td><td><div><div><p>String</p></div></div></td><td><p>Primary email of the user.</p></td><td></td><td></td></tr><tr><td><p>Employee Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Employee ID of the user.</p></td><td></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user.</p></td><td></td><td></td></tr><tr><td><p>Last Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Last name of the user.</p></td><td></td><td></td></tr><tr><td><p>Active</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Indicates whether to return active or inactive users. FORMAT: true or false</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Get Vendors

`<sapconcur-connector:get-vendors>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Limit</p></td><td><div><div><p>Number</p></div></div></td><td><p>The maximum number of items to be returned in a response. The default is 25 and cannot exceed 1000.</p></td><td></td><td></td></tr><tr><td><p>Offset</p></td><td><div><div><p>String</p></div></div></td><td><p>Specifies the starting point for the next query when iterating through the collection response. Use with paged collections of resources.</p></td><td></td><td></td></tr><tr><td><p>Sort Direction</p></td><td><div><div><p>String</p></div></div></td><td><p>ascending or descending. The default value is ascending.</p></td><td></td><td></td></tr><tr><td><p>Sort By</p></td><td><div><div><p>String</p></div></div></td><td><p>Field you need to the results to be sorted by. Vendor Name is made the default if no value is sent. Only fields that are added to the vendor form can be used here. Fields have to be specified by name as specified in Doc.</p></td><td></td><td></td></tr><tr><td><p>Search Type</p></td><td><div><div><p>String</p></div></div></td><td><p>Valid Options - exact, begins, contains and ends - Applies for the entire given search parameters. The default value if not sent is exact.</p></td><td></td><td></td></tr><tr><td><p>Vendor Code</p></td><td><div><div><p>String</p></div></div></td><td><p>Vendor Code to be searched.</p></td><td></td><td></td></tr><tr><td><p>Vendor Name</p></td><td><div><div><p>String</p></div></div></td><td><p>Vendor Name to be searched.</p></td><td></td><td></td></tr><tr><td><p>Tax Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Tax ID to be searched.</p></td><td></td><td></td></tr><tr><td><p>Buyer Account Number</p></td><td><div><div><p>String</p></div></div></td><td><p>Buyer Account Number to be searched.</p></td><td></td><td></td></tr><tr><td><p>Address Code</p></td><td><div><div><p>String</p></div></div></td><td><p>Address Code to be searched.</p></td><td></td><td></td></tr><tr><td><p>Address1</p></td><td><div><div><p>String</p></div></div></td><td><p>Address 1 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Address2</p></td><td><div><div><p>String</p></div></div></td><td><p>Address 2 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Address3</p></td><td><div><div><p>String</p></div></div></td><td><p>Address 3 to be searched.</p></td><td></td><td></td></tr><tr><td><p>City</p></td><td><div><div><p>String</p></div></div></td><td><p>City to be searched.</p></td><td></td><td></td></tr><tr><td><p>State</p></td><td><div><div><p>String</p></div></div></td><td><p>State to be searched.</p></td><td></td><td></td></tr><tr><td><p>Postal Code</p></td><td><div><div><p>String</p></div></div></td><td><p>Postal Code to be searched.</p></td><td></td><td></td></tr><tr><td><p>Approved</p></td><td><div><div><p>String</p></div></div></td><td><p>Find Approved/Unapproved Vendors, True/False</p></td><td></td><td></td></tr><tr><td><p>Country</p></td><td><div><div><p>String</p></div></div></td><td><p>Country to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom1</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 1 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom2</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 2 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom3</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 3 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom4</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 4 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom5</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 5 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom6</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 6 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom7</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 7 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom8</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 8 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom9</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 9 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom10</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 10 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom11</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 11 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom12</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 12 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom13</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 13 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom14</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 14 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom15</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 15 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom16</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 16 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom17</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 17 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom18</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 18 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom19</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 19 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Custom20</p></td><td><div><div><p>String</p></div></div></td><td><p>Custom 20 to be searched.</p></td><td></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Recall Request (Decommissioned)

`<sapconcur-connector:recall-request>`

> [!NOTE] This operation uses the SAP Concur Travel Request v3.1 API, which SAP is decommissioning
> on November 3, 2026.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Request ID.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Submit Request (Decommissioned)

`<sapconcur-connector:submit-request>`

> [!NOTE] This operation uses the SAP Concur Travel Request v3.1 API, which SAP is decommissioning
> on November 3, 2026.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Request ID.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Attendee (Deprecated)

`<sapconcur-connector:update-attendee>`

> [!NOTE] This operation uses the SAP Concur Attendees v3 API, which SAP deprecated on July 1, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Attendee Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who added the attendee to an expense. The user who is performing this API request must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Attendee Type (Deprecated)

`<sapconcur-connector:update-attendee-type>`

> [!NOTE] This operation uses the SAP Concur Attendee Types v3 API, which SAP deprecated on July
> 1, 2025.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Attendee Type Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the attendee type.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Digital Tax Invoice

`<sapconcur-connector:update-digital-tax-invoice>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Digital Tax Invoice Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the digital tax invoice to update.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Entry Attendee Association

`<sapconcur-connector:update-entry-attendee-association>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Entry Attendee Association Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns this entry-attendee association. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the entry-attendee association to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Expense Entry

`<sapconcur-connector:update-expense-entry>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Expense Entry Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the entries. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the expense entry to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Expense Itemization

`<sapconcur-connector:update-expense-itemization>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Expense Itemization Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user who owns the itemizations. The user must have the Web Services Admin role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the expense itemization to delete.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Invoices

`<sapconcur-connector:update-invoices>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Invoices Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update List Item (Deprecated)

`<sapconcur-connector:update-list-item>`

> [!NOTE] This operation uses the SAP Concur List v3 / List Item v3 API, which SAP deprecated on
> April 16, 2021.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update List Item Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier ofListitem to delete</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Payment Request

`<sapconcur-connector:update-payment-request>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Payment Request Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Purchase Order

`<sapconcur-connector:update-purchase-order>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Purchase Order Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Quick Expense (Decommissioned)

`<sapconcur-connector:update-quick-expense>`

> [!NOTE] This operation uses the SAP Concur Quick Expense v3.0 API, which SAP has decommissioned.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Quick Expense Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The ID of the quick expense to be deleted.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Report

`<sapconcur-connector:update-report>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Report Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Optional.Login ID for the Report Owner.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>The unique identifier for the report.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>String</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Request (Decommissioned)

`<sapconcur-connector:update-request>`

> [!NOTE] This operation uses the SAP Concur Travel Request v3.1 API, which SAP is decommissioning
> on November 3, 2026.

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Request Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>User</p></td><td><div><div><p>String</p></div></div></td><td><p>Login ID of the user. Optional. The user must have the Web Services Admin (Professional) or Can Administer (Standard) user role to use this parameter.</p></td><td></td><td></td></tr><tr><td><p>Do Submit</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Trigger a submit action upon a successfull save operation</p></td><td></td><td></td></tr><tr><td><p>Force Submit</p></td><td><div><div><p>Boolean</p></div></div></td><td><p>Force the submit operation even if non-blocking functional exceptions were to be raised on request creation or update operation.</p></td><td></td><td></td></tr><tr><td><p>Id</p></td><td><div><div><p>String</p></div></div></td><td><p>Request ID.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Update Vendors

`<sapconcur-connector:update-vendors>`

### Parameters

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Name</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Configuration</p></td><td><p>String</p></td><td><p>Name of the configuration to use.</p></td><td></td><td><p>x</p></td></tr><tr><td><p>Update Vendors Request Data</p></td><td><div><div><p>Any</p></div></div></td><td></td><td><p><code>#[payload]</code></p></td><td></td></tr><tr><td><p>Target Variable</p></td><td><div><div><p>String</p></div></div></td><td><p>Name of a variable that stores the operation’s output.</p></td><td></td><td></td></tr><tr><td><p>Target Value</p></td><td><div><div><p>String</p></div></div></td><td><p>Evaluate this expression against the operation’s output and store the results in the target variable.</p></td><td><p><code>#[payload]</code></p></td><td></td></tr></tbody></table>

### Output

<table><colgroup><col> <col></colgroup><tbody><tr><td><div><div><p>Type</p></div></div></td><td><div><div><p>Any</p></div></div></td></tr></tbody></table>

### For Configurations

- config

## Expiration Policy Type

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th>Field</th><th>Type</th><th>Description</th><th>Default Value</th><th>Required</th></tr></thead><tbody><tr><td><p>Max Idle Time</p></td><td><div><div><p>Number</p></div></div></td><td><p>A scalar time value for the maximum amount of time a dynamic configuration instance should be allowed to be idle before it’s considered eligible for expiration.</p></td><td></td><td></td></tr><tr><td><p>Time Unit</p></td><td><div><div><p>Enumeration, one of:</p></div><div><ul><li><p>NANOSECONDS</p></li><li><p>MICROSECONDS</p></li><li><p>MILLISECONDS</p></li><li><p>SECONDS</p></li><li><p>MINUTES</p></li><li><p>HOURS</p></li><li><p>DAYS</p></li></ul></div></div></td><td><p>A time unit that qualifies the maxIdleTime attribute.</p></td><td></td><td></td></tr></tbody></table>

## See Also

[Salesforce Help](https://help.salesforce.com)

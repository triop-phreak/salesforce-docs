---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b00d6faa1b252366d953aadedcb31e82dd8a18f77f14d5060b109635cc98849
title: Email Alert Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-action/guides/api-action/objects/actions-obj-email-alert.md
canonical_url: https://developer.salesforce.com/docs/platform/api-action/guide/actions-obj-email-alert.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5f1529c4838d6e225041ff558125881bb21781a8569f775d0b43649b742072a
products:
  - Salesforce Platform
---

# Email Alert Actions

Send emails from flows by reusing already-configured workflow email alerts.

The email alert is already configured with the email's contents, recipients, and sender, so the flow only has to provide the record ID. Email alerts are entity-specific. For more information about creating email alerts, see [Creating Email Alerts for Workflow, Approvals, or Milestones](https://help.salesforce.com/apex/HTViewHelpDoc?id=creating_workflow_alerts.htm) in Salesforce Help. Make sure to review the [daily limits](https://help.salesforce.com/articleView?id=workflow_limits_email.htm) for emails sent from email alerts.

This object is available in API version 32.0 and later.

## Supported REST HTTP Methods

**URIs:**

-   Get a list of available email alert actions: `/services/data/vXX.X/actions/custom/emailAlert`
-   Get information about a specific email alert action: `/services/data/vXX.X/actions/custom/emailAlert/entity_name/action_name`

**Formats:** JSON, XML

**HTTP Methods:** GET, HEAD, POST

**Authentication:** `Authorization: Bearer token`

## Inputs

The email alert action uses the record specified by `SObjectRowId` to get the information it needs. For example, if a Case was specified for the action, the action could retrieve the email address and recipient's name from the Case object's _SuppliedEmail_ and _SuppliedName_ fields, respectively.

|Input|Type|Description|
|-----|----|-----------|
|`SObjectRowId`|ID|Required. The ID of a record such as an Account.|

## Outputs

None.


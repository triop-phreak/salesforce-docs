---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66384659c364dc940d5cc887ae2cbaadd3cdfa5ddaf485f8281b5ad1957bd4e1
title: Create Email Activity with Associations Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_actions_activities_associate_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_activities_associate_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8025fc11ffc232b1a2b0cb5141c4ec0fd734091a90a581718d6049a6ae114748
description: "This action creates activity and email message entity records from temporary email records and associates them with specified account, contact, lead, opportunity, and user records. To be used in the Activities: Match Email to Records flow. Requires that Sync Email as Salesforce Activity is enabled in Einstein Activity Capture."
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Create Email Activity with Associations Action

This action creates activity and email message entity records from temporary email records and associates them with specified account, contact, lead, opportunity, and user records. To be used in the Activities: Match Email to Records flow. Requires that Sync Email as Salesforce Activity is enabled in Einstein Activity Capture.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein Activity Capture Standard in Sales in <strong>Starter</strong>, <strong>Professional</strong>, and <strong>Enterprise</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with <strong>Unlimited</strong> Edition and <strong>Einstein 1 Sales</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Einstein for Sales, which is included in <strong>Einstein 1 Sales</strong> Edition, and available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Engagement in Sales, which is included in <strong>Performance</strong> and <strong>Unlimited</strong> Editions, and available for an extra cost in <strong>Professional</strong> and <strong>Enterprise</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Revenue Intelligence, which is available for an extra cost in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

For example, an email conversation occurs between sales reps and clients. Einstein Activity Capture stores the client email address automatically. Another action matches the email address to associated contact records and an opportunity record. Then, this action creates activity and email message entity records from temporary email records and associates them with specified account, contact, lead, opportunity, and user records.

In Flow Builder, add an Action element to your flow. In the New Action window, search for Activities Match, and then select **Create Email Activity with Associations**.

## Set Input Values

Use values from earlier in the flow to set the inputs for the action. The sum of records in contacts, leads, and users must be 50 or less per email message.

 
| Field | Description |
| --- | --- |
| Account | Required. The account record to associate with the specified activity. |
| Temporary Email ID | Required. The ID of the temporary email record to be synced as standard activity and email message entity records. |
| Contacts | Required. The collection of contact records to associate with the specified activity. |
| Leads | Required. The collection of lead records to associate with the specified activity. |
| Opportunity | Required. The opportunity record to associate with the specified activity. |
| Users | Required. The collection of user records to associate with the specified activity. |

## Error Conditions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91181e232">Error Condition</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91181e235">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d91181e232 ">Temporary Email ID isn’t of type EmailMessage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91181e235 ">
              <p>Something's not right with the ID specified for the Temporary Email ID. Check it
                and try again.</p>
              <p style="margin-bottom:0;">Error Code: INVALID_INPUT</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d91181e232 ">The list of matched contact, user, or lead records exceeds the limit of 250
              entries</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91181e235 ">
              <p style="margin-bottom:0;">Error Code: LIMIT_EXCEEDED</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Error Condition" class="slds-cell-wrap" style="vertical-align:top;" headers="d91181e232 ">Temporary Email ID is null or empty</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d91181e235 ">
              <p dir="ltr">Specify a value for the Temporary Email ID.</p>
              <p style="margin-bottom:0;">Error Code: REQUIRED_FIELD_MISSING</p>
            </td>

          </tr>
        </tbody>
      </table>

## Usage

To use this action, enable Sync Email as Salesforce Activity. The action is designed mainly for use within the Activities: Match Email to Records flow. If a user manually associated an email message with a user, contact, lead, account, or opportunity record, then this action doesn’t overwrite that association.

## How It Works

This action uses as input a list of users, contacts, and leads, and an account and opportunity. It saves information about these associated records to the EmailMessage record. The action uses the Temporary Email ID and contacts, users, and leads to update the **CcIds**, **FromId**, and **ToIds** fields on EmailMessage. It uses an account or opportunity record to update the **RelatedToId** field on the EmailMessage.

When the action updates the **CcIds**, **FromId**, and **ToIds** fields on EmailMessage, the EmailMessageRelation record is updated automatically. Similarly, the **AccountId** and **RelationId** fields on the Task record are updated automatically.

## Limitations

This action is limited to usage within a flow. It can't be invoked through other methods such as Apex, REST API, Copilot, Prompt Studio, or Einstein Bots. While actions can typically be invoked through various frameworks like InvocableActionService, this specific action is restricted solely to Flow.

If the email message’s HTML body exceeds 131KB, then the text body is saved. If the text body exceeds 131,072 characters, then any characters after the limit are truncated.

The limit of matched users, contacts, and leads is 50 total. If more than 50 matches are found, then the action prioritizes the user record matches first, then the contact and lead matches.

If the activityId field is empty when debugging this action, use the Developer Console to query StagedEmail for a value.

#### See Also

- [Test or Troubleshoot Flows with the Flow Builder Debugger](https://help.salesforce.com/s/articleView?id=platform.flow_test_debug.htm&release=264.0.0&type=5 "For flows that don't use Test Mode, use the Debug option to test or troubleshoot the flow. Review step-by-step details of how the flow runs and the path it takes.")
- [Flow Builder Debugger Considerations](https://help.salesforce.com/s/articleView?id=platform.flow_considerations_troubleshooting.htm&release=264.0.0&type=5 "Use these considerations when you debug a flow in Flow Builder.")
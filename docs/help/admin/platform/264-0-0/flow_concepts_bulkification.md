---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0473e3d838ef4e81050c62ff297ba417efa264ff91f6b04c11fe9981754a685
title: Flow Bulkification in Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_concepts_bulkification.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_concepts_bulkification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3e70d1b737dbf8ba58633c332fc0be18222c7a6af16c49975463f43f8a192d8
description: When a flow runs for multiple records at the same time, Salesforce creates one flow interview per record. Bulkification groups similar operations when interviews for the same flow reach the same element, helping the transaction use fewer queries and statements.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Bulkification in Transactions

When a flow runs for multiple records at the same time, Salesforce creates one flow interview per record. Bulkification groups similar operations when interviews for the same flow reach the same element, helping the transaction use fewer queries and statements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Without bulkification, 100 interviews each performing their own Salesforce Object Query Language (SOQL) queries and Data Manipulation Language (DML) statements can quickly exceed governor limits. Salesforce prevents governor limit failures by automatically grouping operations. When multiple interviews reach the same element, Salesforce batches their operations—one SOQL query instead of 100, or one DML statement instead of 100.

Salesforce automatically groups operations when multiple interviews reach the same element. However, Salesforce doesn’t automatically consolidate operations within a single flow’s logic. For example, a Create Records element inside a loop performs one DML operation per iteration.

- **[How Flow Bulkification Works](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_bulkification.htm&release=264.0.0&type=5)**  
    Salesforce bulkifies operations when interviews for the same flow reach the same element.
- **[Bulkifiable Flow Elements](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_bulkification.htm&release=264.0.0&type=5)**  
    Flows can bulkify any element that performs a DML statement or SOQL query or does something else external to the flow, like sending an email.
- **[Example of Flow Bulkification](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_bulkification.htm&release=264.0.0&type=5)**  
    This example demonstrates how operations are bulkified for a flow when 100 cases are updated through Data Loader.

#### See Also

- [How Flows Run in Transactions](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_transaction.htm&release=264.0.0&type=5 "Flows run within transactions that group operations as a single unit. When any operation fails, the entire transaction rolls back to maintain data integrity. This includes Apex triggers, escalation rules, and all flow interviews in the transaction.")

## How Flow Bulkification Works

Salesforce bulkifies operations when interviews for the same flow reach the same element.

When multiple interviews for the same flow run in one transaction, each interview runs until it reaches a bulkifiable element. Salesforce takes all the interviews that stopped at the same element and intelligently runs those operations together. If other interviews are at a different element, Salesforce then intelligently runs those operations together. Salesforce repeats this process until all the interviews finish.

If, despite the bulkification, any interview hits a governor limit, all the interviews in the transaction fail. Any operations that the interviews performed in the transaction are rolled back, and the transaction doesn’t try to perform the operations again. Any operations that access external data aren’t rolled back.

If an error that isn’t due to a governor limit occurs while running one of these elements, Salesforce attempts to save all successful record changes in the bulk operation up to three times.

- Subflow (Create Records and Update Records elements only)
- Create Records
- Update Records

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_example.png)

Example When you upload 100 cases, the flow MyFlow\_2 triggers one interview for each case.

- 50 interviews stop at Create Records element Create\_Task\_1.
- The other 50 interviews stop at Create Records element Create\_Task\_2.

The result? At least two groups of bulk operations run.

- One for the 50 interviews that run Create\_Task\_1
- One for the 50 interviews that run Create\_Task\_2

## Bulkifiable Flow Elements

Flows can bulkify any element that performs a DML statement or SOQL query or does something else external to the flow, like sending an email.

### Elements that create, update, or delete records

When a record is created, updated, or deleted, the transaction performs a DML statement.

- Create Records elements
- Update Records elements
- Delete Records elements
- Quick Action, Post to Chatter, or Submit for Approval core actions
- Apex Action elements—depending on the specific Apex action

### Elements that look up records

When fields on a record are looked up, the transaction performs a SOQL query.

- Get Records elements
- Update Records elements
- Delete Records elements
- Apex Action elements—depending on the specific Apex action

### Elements that send emails

- Send Email core actions
- Email Alert elements
- Apex Action elements—depending on the specific Apex action

#### See Also

- [_Apex Developer Guide_ : Running Apex with Governor Execution Limits](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_limits_tips.htm)

## Example of Flow Bulkification

This example demonstrates how operations are bulkified for a flow when 100 cases are updated through Data Loader.

### The Associated Flow

To better understand, here’s the design of the associated flow. This flow checks each case and posts to Chatter based on the number of open cases for the parent account.

![Screenshot of example flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_bulkification.png)

The flow:

- Looks up the case’s parent account and how many open cases that account has.
- Checks whether the account has more than five cases open.
- If the account has more than five open cases:
    - Looks up the division manager for the account.
    - Posts on the account’s Chatter feed to notify the division manager and the account owner.
- If the account has five or fewer open cases, posts on the account’s Chatter feed to notify only the account owner.

### The Bulkified Interviews

When you update the records, one flow interview is created for each case simultaneously. All of the interviews are associated with the same flow. Each interview runs until it gets to a bulkifiable element.

The first interview goes through the Get Records element (1). Because Get Records can be bulkified, the interview waits there until all the other interviews have done the same. Then, Salesforce runs all the Get Records operations together (because they’re all for the same element in the same flow). Instead of 100 SOQL queries, the transaction issues one SOQL query.

The Decision element (2) evaluates the first interview. The account has six cases, so the interview is routed down the “More than 5” path. The interview proceeds to the second Get Records element (3a). Because it’s a bulkifiable element, the interview waits there.

The Decision element (2) evaluates the second interview. This account has one case, so the interview is routed down the “5 or fewer” path. The interview proceeds to the Post to Chatter core action (4). This element is also bulkifiable, so the interview waits there.

After all the interviews have been processed, 30 are waiting to run the second Get Records element (3a) and the remaining 70 are waiting to run the Post to Chatter core action (4).

Salesforce runs all the Get Records (3a) operations for the first 30 interviews together. Instead of 30 separate SOQL queries, the transaction issues one.

Next, the transaction returns to the Post to Chatter core action (4), where the 70 interviews are ready to run their Post to Chatter operations. Remember, the accounts in these interviews don’t have more than five cases. Salesforce runs the Post to Chatter operations together. Instead of 100 separate DML statements to create each Chatter post, the transaction issues one DML statement to create all 100 posts at one time. Because the Post to Chatter core action isn’t connected to a subsequent element, those 70 interviews finish.

The 30 interviews—which looked up the relevant division manager—proceed to the final Post to Chatter core action (3b). When all 30 interviews are ready, Salesforce runs all 30 Post to Chatter operations together. Instead of issuing 30 separate DML statements for the individual Chatter posts, it issues one. Because the Post to Chatter core action isn’t connected to another element, those 30 interviews finish.
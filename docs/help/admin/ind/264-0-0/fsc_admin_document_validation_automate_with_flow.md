---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f37a3755bdb9252f8b73fc2cd15bd067461ca441398a610c819d05967e3e1e3
title: Automate Validation with Flow Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_document_validation_automate_with_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_document_validation_automate_with_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 783d226d1ee14eb1d1671f386d2da4fb943ce8b89e94d3942ab1d59bb5a6fa3e
description: Use an autolaunched flow to trigger the document extraction and comparison process when a user uploads a file. The flow sends the document to the AI engine, which evaluates the content against your validation definitions.
products:
  - Financial Services
release: "264"
---
# Automate Validation with Flow Builder

Use an autolaunched flow to trigger the document extraction and comparison process when a user uploads a file. The flow sends the document to the AI engine, which evaluates the content against your validation definitions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions that have <span>Financial Services Cloud</span> enabled.</td></tr></tbody></table>

Set Up a Record-Triggered Flow

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **New Flow**.
3. Select **Record-Triggered Flow**, and then click **Create**.
4. For **Object**, select **Party Profile**.
5. Set Trigger the Flow When to **A record is updated**.
6. Under **Set Entry Conditions**, set Condition Requirements to **All Conditions Are Met (AND)**, and then add this condition:
    1. Field: Parent Record ID
    2. Operator: Equals
    3. Value: {!$Record.Id}
7. Under Optimize Flow For, select **Actions and Related Records**.
8. Add a Get Records element to the canvas.
9. Set the Label to Get DCI, and for Object, select **Document Checklist Item**.
10. Under Filter Document Checklist Item Records, add this condition:
    1. Field: Parent Record ID
    2. Operator: Equals
    3. Value: {!$Record.Id}
11. Set How Many Records to Store to **All records**, and set How to Store Record Data to **Automatically store all fields**.
12. Add a Loop element after the Get DCI element.
13. Set Collection Variable to **Document Checklist Items from Get DCI**, and set Direction to **First item to last item**.
14. On the For Each path inside the loop, add an Action element.
15. Search for and select **Request Document Extraction Validation**.
    
    Set the **Label** to Document Extraction Validation Request Action 1.
16. Under Set Input Values, set Document Checklist Item ID to **Current Item from Loop (Loop 1) > Document Checklist Item ID**, and set Processing Type to **Document Extraction and Validation**.
17. Save and activate the flow.

Trigger the Action from Stage Management

1. In your application's Stage Management configuration, locate the stage transition where document validation should be initiated, such as a document review stage.
2. Add an autolaunched flow to the stage transition.
    
    In the autolaunched flow, add an Action element, and select the **Request Document Extraction Validation** invocable action.
3. Pass the document checklist item ID associated with the record to the action.

After the flow runs, review the extraction and validation results in the Document Extraction Request related list on the document checklist item. Verify the Document Extraction Request Step records to check the status of each step involved in the document extraction request process.
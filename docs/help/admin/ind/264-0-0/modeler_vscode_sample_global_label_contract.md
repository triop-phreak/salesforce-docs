---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a43c6c02df7638cb765acda08ced4e1172130572ffcbe091cce763afa51f723
title: Sample Global Label Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_sample_global_label_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_sample_global_label_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6342f920577d94bfb079c6314ba01785564140517f82e7ec5baaaae8fefff357
description: Here’s a snippet of the global label contract.
products:
  - Consumer Goods
release: "264"
---
# Sample Global Label Contract

Here’s a snippet of the global label contract.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

```
<Global>
  <!-- Labels for Message Boxes -->
  <Label id="Back" text="Back" translationStatus="7" />
  <Label id="MessageBox_Title_Notification" text="Notification" translationStatus="7" />
  <!-- Visit Card -->
  <Label id="CardVisits_NoDataMessageMainDateText" text="No visits planned," translationStatus="7" />
  <Label id="priorityLabelId" text="Priority" translationStatus="7" />
  <!-- Sync Card -->
  <Label id="ReplicationSyncCard_Visit_Plural" text="Visits" translationStatus="7" />
  <Label id="ReplicationSyncCard_Visit_Singular" text="Visit" translationStatus="7" />
  <!-- Visit Context Menu -->
  <Label id="Complete" text="Complete" translationStatus="7" />
  <Label id="Reschedule" text="Reschedule" translationStatus="7" />
  <Label id="NavigateToCustomer" text="Navigate to Store" translationStatus="7" />
  <Label id="Delete" text="Delete" translationStatus="7" />
  <Label id="Info" text="Info" translationStatus="7" />
  <Label id="Execute" text="Execute" translationStatus="7" />
  <Label id="AddImage" text="Add Image" translationStatus="7" />
  <Label id="ReviewImages" text="Review Images" translationStatus="7" />
  <Label id="NoOfPicturesExceedsMaxCount" text="You can add only 5 images." translationStatus="7" />
  <!-- Visit List Empty Message -->
  <Label id="CardVisits_NoDataMessageMainText" text="Looks free and clear!" translationStatus="7" />
  <Label id="CardVisits_NoDataMessageSubText" text="You don't have any visits scheduled." translationStatus="7" />
  <!-- Visit Calendar -->
  <Label id="Display_Current_Week" text="CW" translationStatus="7" />
  <!-- details skipped for brevity -->
</Global>
```
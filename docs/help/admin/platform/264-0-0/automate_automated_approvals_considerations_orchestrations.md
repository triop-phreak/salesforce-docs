---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b067c1bfe9bea99357316b46a95e4b4831d2f4a6aa547c14d75356bf385004c
title: Considerations for Flow Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_considerations_orchestrations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_considerations_orchestrations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8dd6152a96bfb978de07d343635b2d6de8bdd26f76536488a60240a39e70a55a
description: Consider entry and exit condition requirements, events triggered by record changes, input values, and email notifications when you design and use flow approval processes.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Flow Approval Processes

Consider entry and exit condition requirements, events triggered by record changes, input values, and email notifications when you design and use flow approval processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_about_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Flow Approval Processes.">View supported editions for Flow Approval Processes.</a></td></tr></tbody></table>

## Entry and Exit Condition Requirements

Resources selected for a requirement for a step entry condition or a stage or step exit condition can contain flow approval process resources or global variables. There are limitations for what you can include in a requirement.

- To use a record for the Resource or Value fields, you must select a field on the record.
- The referenced record must use fields from its object, not fields from a related record.

## Stage and Step Requirements

You can use up to 10 requirements to determine when a step is ready to start or when to mark a stage or an approval step complete. A change to a record referenced in one of these requirements can trigger the orchestration run associated with an approval submission to evaluate the status of the current stage and the outstanding steps within it. However, some requirement resources don’t trigger condition evaluations.

These requirement resources don’t trigger condition evaluations.

- Resource is a null record.
- Resource is a record with an invalid ID.
- Resource is a global variable in an autolaunched approval orchestration.
- Resource is a global variable other than $Record in a record-triggered approval orchestration.
- Resource is a record of an object that doesn’t support change events.

## Events for Record-Change-Triggered Flow Approval Processes

A requirement for a step entry condition or a stage or step exit condition can contain a reference to a record. Changes to that record can trigger the flow approval process to evaluate the status of the current stage and the outstanding steps within it. There are limitations for when the record can trigger condition evaluations.

- The referenced record’s parent object must support change events.
- The referenced record fields aren’t IsDeleted, SystemModeStamp, or any field that’s derived from a related record or a formula.
- The referenced record can't be null or have an invalid ID.
- The referenced record can be a global variable in an a flow approval process.

## Input Values for Flows

If the combined input values for a flow called by an approval step or by a background step is more than 32,768 characters, the flow approval process fails. This error can be caused by passing one or more records to a flow called by a step. To avoid this error, pass a record ID to the referenced flow, and use a Get Records element in the flow with the passed ID. Using a passed ID with a Get Records element also means that you always have the latest version of the record.

## Email Notifications

When a flow called by a step fails and causes an orchestration run that's associated with a parent approval submission to fail, two email notifications are sent.

- A flow error notification
- A flow approval process error notification
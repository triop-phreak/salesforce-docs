---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 16d9d4cb8cdb3c068e8c8961d3f0a36dbe71d79744d7eca76e8150af9b33ff88
title: Change Event Trigger Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-trigger-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-trigger-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 376ade461f1fec54db74742f6cf879de0b172237a357e407adff2f2df858c6f4
products:
  - Salesforce Platform
---

# Change Event Trigger Considerations

Keep these considerations in mind when working with change events in Apex triggers.

**Triggers for Non-Enabled Objects**

You can save an Apex trigger for a change event object even if the object isn’t selected for notifications on the Change Data Capture page. When the object isn’t selected, the trigger doesn't fire. To ensure that the trigger fires, select the object for notifications. Any type of change event fires a change event trigger, including gap events and overflow events.

**No Formula Field Support**

Formula fields aren't supported in Change Data Capture. They’re null in a change event trigger, regardless of whether they were changed. For information on which field values aren’t included, so are null in a trigger, see [Change Event Fields](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-message-structure.md#change-event-fields).

**Null Name Field for Person Accounts**

For a person account, the Name compound field in the AccountChangeEvent received in the trigger is null. The FirstName and LastName fields, which are included in the Name field, contain the person account first name and last name values. In contrast, the ContactChangeEvent Name field contains the concatenated values of the salutation, first name, and last name.

**Infinite Trigger Loop**

If your trigger updates records of the same object as the one that corresponds to the received change event, then the trigger can fire recursively and exceed limits. To avoid infinite trigger recursion, ensure that you limit your updates so they don't occur every time the trigger refires.


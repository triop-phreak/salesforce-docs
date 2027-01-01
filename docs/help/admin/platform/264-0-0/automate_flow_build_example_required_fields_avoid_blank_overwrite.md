---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4af875146a551aa46ced13e7437bcf3fa8bcfda2af7e0212fb065d5a5a17a5cf
title: Avoid Overwriting Required Fields When a Screen Flow Updates a Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_required_fields_avoid_blank_overwrite.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_required_fields_avoid_blank_overwrite.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96cf771666f6c58f8f9f40a3e66e6ced8ffe63ab6c24357bc8ba04c63b0f5bea
description: When your screen flow collects field values and updates an existing record, prevent blank screen input from overwriting required fields and causing REQUIRED_FIELD_MISSING errors.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Avoid Overwriting Required Fields When a Screen Flow Updates a Record

When your screen flow collects field values and updates an existing record, prevent blank screen input from overwriting required fields and causing REQUIRED\_FIELD\_MISSING errors.

In a screen flow that updates a record, any value you pass into an Update Records element overwrites the current value on the record. If you map a screen component to a required field in Update Records and the user leaves it blank, the flow writes a blank. The record then has a missing required value and the flow can fail with REQUIRED\_FIELD\_MISSING.

Use one of these approaches so that blank screen input doesn’t overwrite required fields.

1. Identify which screen components map to required fields on the record you're updating.
    
    If you're not sure of the required fields, create a record in the UI and note the fields with a red asterisk. Alternatively, check the object in Object Manager or Schema Builder. See [Identify Required Fields](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_required_fields_identify.htm&release=264.0.0&type=5 "Before building a flow, identify the required fields for the object's records. There are two options: use Schema Builder or create a record on the object, but don't save it. Either option shows the required fields, but Schema Builder also shows system populated fields that you don't include in a flow.").
2. Choose how to prevent blank values from overwriting required fields.
    - Option 1: Mark those screen components as required.
        
        Because a user can't advance until they enter a value for a required field, you never pass a blank field value to Update Records.
    - Option 2: Get the record first and pass the existing value when the user left the field blank.
        
        To load the record (or the fields you need), use a Get Records element before the screen element. On the screen, you can prefill components from the record. In the Update Records element, for each required field, set the value to the screen component when it's not blank, and to the existing record value when it’s blank. Use a Formula resource or a Decision and Assignment to implement that logic.
    - Option 3: Only include the field in Update Records when the user entered a value.
        
        Add a Decision element that checks whether the screen component is blank. When it isn't blank, use an Update Records element to set the required field from the screen component. When it’s blank, exclude that field from Update Records so the flow doesn't write a blank value.
3. Add a fault path to the Update Records element.
    
    A user can still miss a required field, for example due to validation rules or configuration changes. If a user misses a required value, the fault path can show the fault message so the user can correct their input. See [Add a Fault Path for Error Management](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_required_fields.htm&release=264.0.0&type=5 "Build a screen flow that captures all required fields and creates records without REQUIRED_FIELD_MISSING errors. This example demonstrates techniques for identifying required fields and managing errors in flows.").

Your screen flow no longer overwrites required fields with blank values when the user skips a field, so you avoid REQUIRED\_FIELD\_MISSING errors on update.
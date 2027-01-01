---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d46f4bffad61257d03ee2a1e0b8b1fae67effb7065cfc0c7be0d91afd168d6e4
title: Display Data on Flexcards Based on Conditions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_standard_display_data_on_flexcards_based_on_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_standard_display_data_on_flexcards_based_on_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c51600b03f17f9b23fc9629a3e5bfcb7a95efbc173b72b09dbab375ce05f0f8
description: Determine whether to apply conditions to individual Flexcard elements, to the entire Flexcard, or to both. Use states to control what’s available to users at the Flexcard level. For a more granular configuration, apply conditions to specific elements, fields, events, and more. For example, to show an alert icon for escalated cases, apply conditions to that icon. To show different Flexcards based on the payment status of an insurance account, create states for each status.
products:
  - Omnistudio
release: "264"
---
# Display Data on Flexcards Based on Conditions

Determine whether to apply conditions to individual Flexcard elements, to the entire Flexcard, or to both. Use states to control what’s available to users at the Flexcard level. For a more granular configuration, apply conditions to specific elements, fields, events, and more. For example, to show an alert icon for escalated cases, apply conditions to that icon. To show different Flexcards based on the payment status of an insurance account, create states for each status.

- **[Set Up Conditions to a Flexcard Element](https://help.salesforce.com/s/articleView?id=xcloud.os_add_conditions_to_a_flexcard_element_35370.htm&release=264.0.0&type=5)**  
    Apply conditions to Flexcards elements to show only relevant information to your users based on data field values. For example, on a Flexcard that summarizes the terms of a contract, only show reminder text when the contract renewal date is within a defined range.
- **[Set Up Conditions Based on Flexcard States](https://help.salesforce.com/s/articleView?id=xcloud.os_add_conditions_to_a_flexcard_state_35695.htm&release=264.0.0&type=5)**  
    Flexcard states determine the fields and actions available to the user. When you create a Flexcard, Omnistudio assigns a default state. You can create more as needed to offer different information and interactions based on conditions that you define. For example, include an empty state when no data is available, or visual cues when a user action is required such as a payment or an acknowledgment. Or add different buttons based on a support case status such as Reopen for closed cases and View for escalated cases.
- **[Example Flexcard Conditions Setup](https://help.salesforce.com/s/articleView?id=xcloud.os_standard_example_flexcard_conditions_setup.htm&release=264.0.0&type=5)**  
    Review examples to help you determine how to use states or conditions for your use case.
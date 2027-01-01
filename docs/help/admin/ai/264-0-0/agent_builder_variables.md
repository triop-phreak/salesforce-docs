---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 189f8628d18346589618838c79419fbac52fcce9b7b217162357364e6995cbd2
title: Variables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_builder_variables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_builder_variables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5987bf4ac9a41756ce1eae63e7a39e60443742a1cf2fd4594906e932da3bf0ed
description: To improve security and ensure consistent agent behavior, use variables throughout your agent’s reasoning and interactions, such as in filters, instructions, and logical expressions.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Variables

To improve security and ensure consistent agent behavior, use variables throughout your agent’s reasoning and interactions, such as in filters, instructions, and logical expressions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;release=264.0.0&amp;type=5" title="Learn about agent types and default templates for specific clouds and common use cases.">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

A context variable, also called a linked variable, is mapped to an object field. For example, Agentforce Service agents include context variables that are mapped from Messaging Session object fields, including custom fields. Agents with the Telephony connection also include context variables that are mapped from Voice Call object fields.

For example, this Agent Script defines a context variable that stores the messaging session record ID and a context variable that stores the voice call record ID.

```
RoutableId: linked string
    description: "The messaging session ID"
    label: "RoutableID"
    source: @MessagingSession.Id
VoiceCallId: linked string
    description: "The voice call ID"
    label: "VoiceCallId"
    source: @VoiceCall.Id
```

A custom variable, also called a mutable variable, is unique to the agent that it's in, and it holds a value only during the conversation session. Custom variables can store one of these data types: string, number, list, object, boolean. By default, these variables are internal only, meaning that they can only be set in the agent. You can make them external, meaning that they can also be set with the Agent API.

For example, this Agent Script defines a custom string variable that stores a user's name.

```
userName: mutable string
    description: "The name of the user"
    label: "Name"
    visibility: "External"
```

System variables are predefined and hold a value only during the conversation session. These variables are read-only.

Here are some Agent Script examples of how you can use variables throughout your agent’s reasoning and interactions.

- Set a variable to an action input or output. The action uses the set variable’s value as input, or stores the output value in the set variable.
    
    ```
    run @action.Get_Order_Details
        with order_number=@variables.orderNumber
        set @variables.order_id=@outputs.order_id
    ```
- Use a variable in a filter.
    
    ```
    get_order_details: @actions.Get_Order_Details
        available when @variables.isVerified == False
    ```
- Use variables in logical expressions.
    
    ```
    if @variables.order_summary == "":
        run @actions.lookup_current_order
          with member_email=@variables.memberEmail
          set @variables.order_summary=@outputs.order_summary
    ```
- Set variable values.
    
    ```
    set @variables.userName = ”New User”
    ```
- Use variable values in agent responses. For example, you can tell the agent to use a variable in a specific way in subagent instructions.
    
    ```
    | Refer to the user by the name {!@variables.userName}.
    ```
- Use a system variable to tell the agent about the current session. For example, tell the agent to format dates differently for a text or voice conversation in agent-level instructions.
    
    ```
    if @system_variables.current_modality == "text":
        | Format dates in a readable format, such as "8/17/2025".
    if @system_variables.current_modality == "voice":
        | Format dates for speech, such as "August seventeenth 2025".
    ```

- **[Create Variables in Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_variables_create.htm&release=264.0.0&type=5)**  
    Use variables to store and reuse values in your agent’s reasoning and control how an agent makes decisions. For example, when you assign a variable to an action input, your agent can use only the assigned variable to fill the value of the input.
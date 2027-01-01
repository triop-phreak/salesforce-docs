---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 24927402651e53da0f9ebb23982b3244836d57c77b0907b395caf024c79062b2
title: ConnectApi.ActionLinkTemplateBindingInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_action_link_template_binding.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_action_link_template_binding.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25edd94821f1996e1705971426d9c7fde838daad0eba0891289b6b76be1abcc6
description: A key-value pair to fill in a binding variable value from an action link template.
---
# ConnectApi.ActionLinkTemplateBindingInput

A key-value pair to fill in a binding variable value from an action link template.

| Property | Type | Description | Required or Optional | Available Version |
| --- | --- | --- | --- | --- |
| key | String | The name of the binding variable key specified in the action link template in Setup. For example, if the binding variable in the template is {!Binding.firstName}, the key is firstName | Required | 33.0 |
| value | String | The value of the binding variable key. For example, if the key is firstName, this value could be Joan. | Required | 33.0 |

#### See Also

- [ConnectApi.ActionLinkGroupDefinitionInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_action_link_group_definition.htm "The definition of an action link group. All action links must belong to a group. Action links in a group are mutually exclusive and share some properties. Define standalone actions in their own action group.")
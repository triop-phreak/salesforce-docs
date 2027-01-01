---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87d8b7a53a3bfd994caa253184a0a47cd17edef03fe09ad10ebc72549a33ffad
title: Define Which Response Format Each Connection Uses for an Action’s Output
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_render_rules_formats.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_render_rules_formats.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a08c6b1237ad526fa307d1e5841d9675f9a8283c236e4c6b6ed505a9902ea6ce
description: Use an action’s render rules to set the response format for each connection, so that the agent shows the right output format for each channel, instead of letting the LLM pick the format on each turn. Use a pre-built Messaging format, a custom format, or the reserved json format to send raw action output to a Messaging client. Add show_and_return to end the turn after the action runs.
products:
  - Cross Cloud
release: "264"
---
# Define Which Response Format Each Connection Uses for an Action’s Output

Use an action’s render rules to set the response format for each connection, so that the agent shows the right output format for each channel, instead of letting the LLM pick the format on each turn. Use a pre-built Messaging format, a custom format, or the reserved `json` format to send raw action output to a Messaging client. Add `show_and_return` to end the turn after the action runs.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** Documentation that describes previously existing functionality was published during the week of November 16, 2026.

**How:** First, add a response format to the connection in Agentforce Builder. A render rule can reference only formats that the connection owns. Then, in your Agent Script, add a `when` clause to the action in the `reasoning` block, with one clause for each connection.

This example shows a menu lookup as a rich link in Messaging and as a Lightning type in Enhanced Chat v2. The rule also uses `show_and_return` to end the turn after the action runs on Enhanced Chat v2.

```
reasoning:
      actions:
      get_menu: @actions.Get_Menu
      with location=...
      
      when @connection.messaging
      render: @response_formats.messaging_rich_link
      
      when @connection.customer_web_client
      render: @response_formats.es_type_message
      show_and_return: True
```

#### See Also

- [_Agentforce Developer Guide_: Agent Script Pattern: Configure Response Formats by Connection](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-render-rules.html)
- [_Salesforce Help_: Manage Connection Instructions and Response Formats](https://help.salesforce.com/s/articleView?id=ai.agent_connection_instructions.htm&language=en_US)
- [Control How Agent Action Outputs Appear on a Connection](https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_agentforce_render.htm&release=264.0.0&type=5 "Always format an agent action's output the same way on a specific connection with the render nested inline action. If you don't specify an adaptive response format, Agentforce decides which one to use during the conversation. You can also format an action's output as JSON so that a connection can receive the action's structured data directly. And, with show_and_return nested inline action, you can now tell the agent to send a response and end reasoning at the end of an action.")
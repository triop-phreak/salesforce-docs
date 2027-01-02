---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a808f3296accc14f9fbb75ff8d06f8b8b31682728b6a4069003f9096ca95613d
title: "Agent Script Pattern: Configure Response Formats by Connection"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-script/patterns/ascript-patterns-render-rules.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-patterns-render-rules.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ec46e6d6627e8b1c003e19b281f50a44bddc8b32480843fac04f776f8d1bdca
products:
  - Agentforce
---
# Agent Script Pattern: Configure Response Formats by Connection

Use render rules to tailor an action's output for a specific connection, so your agent shows the right UI on every channel. 

## Why Use This Pattern

When one agent serves several channels, you often need exact UI on each one, such as a rich link in Messaging and a Lightning type in Enhanced Chat v2. Without render rules, the LLM picks the format on each turn, so output can drift.  With render rules, you can set the output format per action and connection.

**Pattern Example**: Show a menu lookup as a rich link in Messaging and as a Lightning type in Enhanced Chat v2.

## Use a Different Response Format per Channel

Render the same action differently on each connection.

```agentscript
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

In this example:

- On Messaging, the menu is rendered with the `messaging_rich_link` format, a pre-built format that needs no setup.
- On Enhanced Chat v2, `es_type_message` is the only available format. `show_and_return` ends the turn so the output is more likely to be shown.
- On any other connection, the agent chooses the format as usual.

## Show Only the Final Action's Output

In a multi-action flow, you often want to show only the last result. Use `show_and_return` on the final action.

```agentscript
reasoning:
    actions:
        find_store: @actions.Find_Store
            with location=...

        check_stock: @actions.Check_Stock
            with store_id=...

            when @connection.messaging
                render: @response_formats.messaging_rich_link
                    show_and_return: True
```

In this example, `find_store` has no render rule, and `check_stock` ends the turn after it renders.

## Send Raw Data to a Messaging Client

If your Messaging client builds its own UI, pass the action output through with no structuring. Use the reserved `json` format.

```agentscript
reasoning:
    actions:
        get_store_hours: @actions.Get_Store_Hours
            with location=...

            when @connection.messaging
                render: @response_formats.json
```

In this example, the Messaging client receives the action output unchanged, as a JSON string in `staticContent.text`. Your client code parses the string and renders it. See [Render Rules](https://developer.salesforce.com/docs/ai/agentforce/reference/ascript-ref-render-rules.md#example-payload-for-json) for the payload.

## Tips

- **Use connection instructions for tone and length, and render rules for UI.** Render rules fix the format, not the wording. For an example of connection instructions, see [Local Copy](https://developer.salesforce.com/docs/ai/agentforce/ascript-blocks.md#local-copy). To configure them in Agentforce Builder, see [Manage Connection Instructions and Response Formats](https://help.salesforce.com/s/articleView?language=en_US&id=ai.agent_connection_instructions.htm&type=5).
- **Mark only the outputs you want shown as `is_displayable: True`.** Displayable outputs can reach the customer, so don't mark internal fields.
- **Redact data for `json`.** Raw `json` output isn't filtered. It goes to the client unchanged, so redact personally identifiable information (PII) in the action itself.

## Related Topics

- Reference: [Configure Action Output Format with Render](https://developer.salesforce.com/docs/ai/agentforce/reference/ascript-ref-render-rules.md)
- Reference: [Actions](https://developer.salesforce.com/docs/ai/agentforce/reference/ascript-ref-actions.md)
- Reference: [Tools (Reasoning Actions)](https://developer.salesforce.com/docs/ai/agentforce/reference/ascript-ref-tools.md)
- Guide: [Custom Connections](https://developer.salesforce.com/docs/ai/agentforce/guides/custom-connections/custom-connections.html)

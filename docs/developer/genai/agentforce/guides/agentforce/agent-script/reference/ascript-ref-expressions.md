---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93985042f478c73a78a1858eedb5bd72fa76041195329e8fd32c2f86466e67f3
title: "Agent Script Reference: Conditional Expressions"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-script/reference/ascript-ref-expressions.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-expressions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10f6d5152e29dd05cb59e60bb49ad5f13c08a5e37c3c665ae4456a0bf956a03c
products:
  - Agentforce
---
# Agent Script Reference: Conditional Expressions

`if`, `else if`, and `else` conditions deterministically specify what actions to take or which prompts to include. To specify complex conditions, use parentheses `()` to group `and` and `or` operators within a condition.

For example, you can check a variable's value and then run an action based on the result:

```agentscript
# If the tracking number (represented as a string) isn't empty and is not None, get the tracking updates
if @variables.tracking_number is not None and @variables.tracking_number != "":
    run @actions.Get_Tracking_Updates
else:
    run @actions.Ask_Tracking_Number
```

If you need to nest `and` and `or`operators, you can use parentheses `()`. In this example, the grouped condition `(@variables.HasSalesInterest == True or @variables.WantsMeeting == True)` is evaluated first. The condition evaluates as true if either one of `HasSalesInterest` or `WantsMeeting` is true.

```agentscript
reasoning:
        instructions: ->
            | Select the best tool to call based on conversation history and user's intent.
        actions:
            go_to_Qualify: @utils.transition to @subagent.Qualify
                available when @variables.customerType == "Valued" and @variables.QualificationEnabled == True and (@variables.HasSalesInterest == True or @variables.WantsMeeting == True) and @variables.QualificationFlowStep != "COMPLETE"
```

You can also check a variable in order to set other variables.

```agentscript
if @variables.order_number == "" and @variables.customer_email == "":
    set @variables.order_found = False
    set @variables.customer_verified = False
```

You can use a conditional expression to determine which natural-language prompt to include.

```agentscript
if @variables.is_late == True:
    | Apologize to the customer for the delay in receiving their order.
else:
    | Tell the customer their order is arriving as scheduled.
```

You can use `if` and `else` inside reasoning instructions to conditionally include different prompt lines for the LLM.

```agentscript
reasoning:
    instructions: ->
        | Your job is solely to help with issues and answer questions by searching knowledge articles.
        if @variables.support_tier == "premium":
            | This is a premium customer. Prioritize their request and offer proactive suggestions.
        else:
            | This is a standard customer. Answer their questions helpfully and suggest upgrading for faster support.
        | If the customer's question is too vague, ask for more details.
```

Use `else if` to specify mutually exclusive conditions.

```agentscript
subagent ReportCurrentState:
    description: |
        Route to this subagent if the user wants to know the current state
    reasoning:
        instructions: ->
            if @variables.state == "A":
                | Tell the user we're in state A.
            else if @variables.state == "B":
                | Tell the user we're in state B.
            else if @variables.state == "B":
                | Tell the user we're in state C.
            else:
                | Chat about the state of a local sports team.
```

You can check whether a variable has a value.

```agentscript
# Note this example demonstrates correct syntax, NOT how to design a production agent
reasoning:
    instructions: ->
      if @variables.account_id is None:
        | What's the account ID for this order?
      if @variables.is_premium_user is not None:
        | This customer's premium status is set to {!@variables.is_premium_user}.
      if @variables.order_lines != None:
        | Order lines on this order: {!@variables.order_lines}.
      if @variables.scheduled_date is None:
        | When would you like to schedule this appointment?
```

**Related Topics**

- [Reasoning Instructions](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-instructions.md)
- [Supported Operators](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-operators.md)
- _Trailhead_: [Programmatic Instructions in Agentforce: Use Conditional Logic to Send the Right Prompt for Each Context](https://trailhead.salesforce.com/content/learn/modules/programmatic-instructions-in-agentforce)

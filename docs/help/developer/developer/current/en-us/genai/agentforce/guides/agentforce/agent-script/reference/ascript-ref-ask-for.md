---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1249175e9f25a38b94aede0749338810cf11c4e6a59337cf10dee246623ce922
title: Collect and Store Customer Information with Ask For (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/genai/agentforce/guides/agentforce/agent-script/reference/ascript-ref-ask-for.md
canonical_url: https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-ref-ask-for.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8aede724a5c547204a6133d9f850d61ac0e083e01c472bd27269c47652ecc35
products:
  - Agentforce
---
# Collect and Store Customer Information with Ask For (Beta)

Use `ask for` inside reasoning instructions to collect information from the customer, one field at a time, and store each response in a variable. For every `ask for` instruction, the agent prompts the customer for a single value, saves the response to the specified variable, and then routes back to the same subagent to collect the next value. The agent routes to the same subagent until every `ask for` variable is populated.

`ask for` also provides basic validation of the customer's input. For example, if the agent expects an email address and the customer's response isn't a valid email address, the agent asks again until it receives a valid value.

**When to use**: Use `ask for` when your subagent needs structured input, like an intake form, before it can transition to the next step or run a downstream action.

This example collects a patient's street address, city, and email address, and then transitions to another subagent.

```agentscript
# This subagent collects information from the customer. After all the information is collected, the subagent transitions to another subagent.
subagent patient_intake:
    description: "Gather the patient's street address, city, and email — one field at a time."
    reasoning:
        instructions: ->
            ask for @variables.patient_address_line1
                instructions: |Please provide the first line of your address (house/building number and street name only).
            ask for @variables.patient_city
                instructions: |Please provide your town or city.
            ask for @variables.patient_email
                instructions: |Please provide your email address.
            if @variables.patient_email is not None:
                transition to @subagent.patient_symptoms

# This subagent demonstrates a transition target. It doesn't do anything.
subagent patient_symptoms:

# This subagent demonstrates a transition target; it doesn't do anything
 label: "patient_symptoms"
 description: |
     Collects the patient symptoms
 reasoning:
     instructions: ->
         | Ask the customer about their symptoms
```

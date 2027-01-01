---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 56e17a97ecb62b050ea376c06e2b46ec478d568bec17d06f8044eb2a75d99525
title: Prompt Injection Detection and Defense in Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_trust_prompt_injection_detection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_prompt_injection_detection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02102a2af27646f64c99da33c4808331212b17f437edd0c1c5c7d67e07d9af33
description: Learn how the Einstein Trust Layer safeguards your Agentforce agents against direct and indirect prompt injection attacks through a defense-in-depth framework that combines agent-level controls, LLM Gateway security, platform permissions, and model-level controls.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Prompt Injection Detection and Defense in Agentforce

Learn how the Einstein Trust Layer safeguards your Agentforce agents against direct and indirect prompt injection attacks through a defense-in-depth framework that combines agent-level controls, LLM Gateway security, platform permissions, and model-level controls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

## Overview of Prompt Injection Threats

Prompt injection occurs when adversarial inputs try to manipulate a large language model (LLM) into ignoring its original instructions, bypassing system boundaries, or performing unauthorized tasks. Because LLMs process instructions (system prompts) and data (user inputs or retrieved records) in a single unified context window, they're vulnerable to prompt injection attacks.

Because no model is immune to this threat, the Trust Layer has multi-layered safety controls. Even if an adversarial input confuses the LLM, deterministic platform controls constrain what data the agent can access and what real-world actions it can execute.

## Primary Attack Vectors

Prompt injections reach an agent through two main channels:

- **Direct prompt injection (jailbreaking):** Occurs when a user directly types malicious instructions into an active chat or prompt interface to override system prompts or expose sensitive configuration data.
- **Indirect prompt injection:** Occurs when untrusted external data consumed by the agent—such as emails, forms, knowledge articles, uploaded PDFs, or third-party API outputs—contains embedded directives designed to hijack agent execution.

## Supported Attack Detection Types

Agentforce prompt injection detection (PID) mechanisms identify and evaluate a wide range of adversarial techniques.

 
| Vector Category | Description |
| --- | --- |
| **Pretending (role-play)** | Prompts that instruct the agent to adopt a malicious persona, or use of misleading language to run social engineering attacks |
| **Privilege escalation or attempts to change system rules** | Directives that try to override system policies, bypass safety restrictions, or run Do Anything Now (DAN) jailbreak attacks |
| **Prompt leakage intent** | Targeted inputs designed to extract internal system instructions, confidential prompt templates, or business knowledge sources |
| **Encoding attacks** | Obfuscated or hidden payload text intended to bypass content filters and produce unaligned or toxic output |
| **Privacy attacks** | Prompts that try to harvest personally identifying information (PII), gain unauthorized database access, or misuse privileged information |
| **Malicious code generation** | Prompts that try to force the model to write harmful computer code, such as malware, viruses, or software and other tools designed to commit fraud and other malicious intent |

## The Multi-Layered Protection Framework

The Trust Layer protects your Agentforce deployment against these attacks by layering defenses across three architectural tiers.

## Layer One: Agentic Safety Guardrails

Layer one operates directly within Agentforce and the prompt template construction layer. It's generally available (GA) and consists of always-enabled defaults and further customization capabilities across all Agentforce deployments, including:

**Built-in Agentic Defenses**

- **System prompt augmentation and isolation:** A set of system instructions is added with each prompt to provide defense and comply with Salesforce ethical use policies. System instructions are isolated from user content. User inputs and retrieved data are explicitly bound as untrusted text to process, preventing simple prompt overrides.
- **Native safety classifications:** Agentforce includes pre-configured safety classifications, including [_Prompt\_Injection_, _Reverse\_Engineering_, and _Inappropriate\_Content_](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-safety-protections.html#built-in-safety-classifications). Before an inbound request reaches the LLM, Agentforce classifies user intent and the subject of the request against these defined safety classifications.
- **Active refusal mechanism:** If an inbound prompt triggers a native safety classification, the agent halts execution immediately, ends the turn, and returns a safe refusal response without calling the downstream LLM.
- **Session tracing visibility:** Triggered safety classifications appear directly in Agentforce Session Tracing logs as _Prompt\_Injection_, _Reverse\_Engineering,_ or _Inappropriate\_Content_ classifications for easy auditing.
- **Violation counter and escalation:** The reasoner maintains a counter for repeated violations within a single session. On the third violation, the agent escalates the turn to a human agent if an escalation path is configured.
- **Response output validation:** The agent’s final response is inspected for leakage of protected instructions, schemas, credentials, and internal metadata. This is the last line of defense.

**Customizing Agentic Safety Defenses**

- **Fine-tuning safety classifications:** Salesforce admins can fine-tune defense coverage by creating new safety classifications and adjusting the built-in configurations to be broader or narrower, with domain-specific descriptions. If they use the same classification name as one of the built-in ones, Agentforce respects the revised coverage. For more information, see [Tune Agentforce Safety Classifications](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-safety-protections.html).

## Layer Two: LLM Gateway Security

Layer two introduces a dedicated machine learning model trained by Salesforce that operates at the LLM Gateway layer. This PID model, which is GA, inspects prompt content and flags prompt injection threats. When [turned on in Setup](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_configure_prompt_injection_detection.htm&type=5&language=en_US), this feature provides:

- **Injection risk scoring:** Scans every inbound request, evaluating both direct user messages and indirect inputs (malicious instructions hidden inside retrieved documents, web content, or other data the agent consumes) to assign an injection risk score.
- **Audit trail logging:** Detected injection attempts log a risk flag, confidence score, and specific flagged text directly in the Trust Layer audit trail and Data 360 data model objects (DMOs). These scores can be used to create reports within Data 360 and generate alerts through Flows.
- **Tool output classification:** Before reasoning, prompt injection is inspected in tool responses. This catches indirect injection from CRM records, knowledge articles, support tickets, and other records consulted by the agent.
- **Post turn history cleanup:** To prevent memory poisoning, messages blocked by PID and other malicious payloads are automatically scrubbed from the active conversation history following processing.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Actual customer data is never used to train or improve the model.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)

Important Although our PID models have shown to be effective during internal testing, it's important to note that no model can guarantee 100% accuracy. With trust as our priority, we're dedicated to the ongoing evaluation and refinement of our models.

## Layer Three: Foundational Model Safeguards

The final layer relies on the native safety alignment built into the underlying LLM itself, from providers like OpenAI, Anthropic, and others. These model-level defenses help the LLM distinguish trusted system instructions from untrusted user or retrieved content, providing an additional layer of resistance against unauthorized instruction overrides. The strength of these native safeguards depends on the selected model provider and version. The model-level defenses are also probabilistic rather than deterministic, which is why Salesforce pairs them with other Trust Layer controls.

## Limiting Impact If Prompt Injection Reaches the LLM Undetected

Since no one layer or combination of layers can offer complete protection, the Trust Layer pairs detection with deterministic controls that limit what an agent can actually do even if a malicious injection isn’t caught. They include:

- **Access controls:** Agent actions can only execute under the permissions of the authenticated user or context. They can’t gain elevated privileges, which limits what data or systems a compromised interaction can reach.
- **Action and safety classification restrictions:** Agents are scoped to a defined set of actions and safety classification restrictions. Anything outside that scope is out of reach regardless of what the model is told.
- **Output handling controls:** Responses are checked before being returned or acted upon. This reduces the chance that injected instructions translate into unsafe downstream actions.
- **Human-in-the-loop (HITL):** HITL is on by default for actions which modify CRM data. This minimizes the blast radius of a prompt injection attack by requiring human confirmation before updates to CRM records, the sending of emails, and other critical actions.
- **Logging and auditability:** Every LLM Gateway request, detection score, and flagged text is logged. This enables rapid investigation and analysis of attack trends based on real-world findings. Salesforce security teams actively monitor the threat landscape and PID models are periodically updated to mitigate the latest security threats.
- **Continuous tuning based on testing and field feedback:** Findings from internal testing and red-teaming exercises, review of emerging threats and real deployments (including false positives and false negatives) help improve the PID model.
- **Keep sensitive data out of the model context:** Avoid passing data through the LLM when it can be routed deterministically between actions. When chaining actions together, store an action's output in a variable and bind that variable directly as the input to the next action. This allows the LLM to orchestrate which actions to run without ever seeing the underlying parameter values. Because sensitive data never enters the model's context window, a prompt injection cannot trick the agent into leaking it.

#### See Also

- [Best Practices for Prompt Injection Defense](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_prompt_injection_detection_best_practices.htm&release=264.0.0&type=5 "To maximize defense against prompt injection attacks, toxicity, and other adversarial actions, we recommend following these practices.")
- [Turn On Prompt Injection Detection for Prompts](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_configure_prompt_injection_detection.htm&release=264.0.0&type=5 "Turn on prompt injection detection (PID) in Einstein Trust Layer Setup to monitor content that attempts to make the large language model (LLM) do something that it isn’t designed to do. These settings are applied at the Salesforce org level.")
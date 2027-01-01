---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 43f2aea3341d162e6eabd68ac34500b1a09d6646c25daf22b660fde6d2691a2d
title: Einstein Audit and Monitoring - Agentforce Session Tracing Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_einstein_audit_monitoring_agentforce_session_tracing.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_einstein_audit_monitoring_agentforce_session_tracing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a1a82b36cfe67579e1eeaa32078d733f1345c807fdef343b17a4c1591a7a624
description: Records the step-by-step logic, thought process, and tool-calling sequence of autonomous agents for every interaction.
products:
  - Security
release: "264"
---
# Einstein Audit and Monitoring - Agentforce Session Tracing Control

Records the step-by-step logic, thought process, and tool-calling sequence of autonomous agents for every interaction.

## Control Name

Agentforce Session Tracing

## Control Overview

Records the step-by-step logic, thought process, and tool-calling sequence of autonomous agents for every interaction.

## Description

Enables the Agentforce Session Tracing, capturing the agent's plan tracer logs, showing how it interpreted a prompt, which topics it selected, and which specific actions it invoked.

## Recommended Configuration

Go to Agent Analytics in Setup. Select the appropriate dashboard template. Ensure that the Tableau Next Limited Consumer and Data Cloud User permission sets are assigned to stakeholders.

## Security Impact

It lets security teams verify that an agent's reasoning didn't drift into unauthorized logic or attempt to bypass guardrails via complex multi-step plans.

## Business Impact

Directly fuels agent optimization, allowing builders to see exactly where a conversation failed (for example, a Topic was too broad) and refine instructions to improve task resolution.

## Security Risk If Not Configured

If an agent executes an unauthorized action or accesses sensitive data, there is no technical trace to reconstruct the logic that led to that decision.

## Threat Scenarios

Reasoning Manipulation: An attacker uses a prompt to trick the agent into a loop that exhausts API credits. Indirect Injection: Malicious data in a Knowledge article causes the agent's reasoning to hallucinate an unauthorized refund.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Essential for agents with Private Actions (for example, agents that can update billing, reset passwords, or access HR files) that have instructions to perform tasks involving sensitive data.

## Higher Risk When

Tracing is disabled, or data retention in Data Cloud is set to less than 30 days, preventing retroactive forensic analysis of security incidents.

## Low Risk When

Session traces are regularly sampled and reviewed using custom implementation to ensure adherence to system instructions.

## Business and Integration Considerations

Session Tracing data is voluminous and consumes Data Cloud Platform Credits. Companies must balance the depth of tracing with their available storage and processing budget.

## Security Health Review Guidance

Security Health Review audits the `Agentforce Session Tracing` configuration to confirm that tracing is active and that data is being successfully ingested for all active agents.

## Who Is Impacted

AI architects, SecOps, compliance officers, and agent builders.

#### See Also

- [Set up Agentforce Session Tracing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_session_trace_setup.htm&type=5&language=en_US)
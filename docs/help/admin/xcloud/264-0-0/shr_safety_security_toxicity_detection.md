---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84a25141b957e7c494ab3057b49432dc130d84a9b237fc6d2ce91b667f9e7c24
title: Safety and Security - Toxicity Detection Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_safety_security_toxicity_detection.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_safety_security_toxicity_detection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fe01e6798ee0660e27df7049df4ddfae331680042d78c22bfb6a5edb4eafd13
description: Automatically scans AI prompts and generated responses to identify, flag, and score harmful language across multiple categories (for example, hate speech, violence, profanity).
products:
  - Security
release: "264"
---
# Safety and Security - Toxicity Detection Control

Automatically scans AI prompts and generated responses to identify, flag, and score harmful language across multiple categories (for example, hate speech, violence, profanity).

## Control Name

Einstein Trust Layer - Toxicity Detection in Prompt & Response

## Control Overview

Automatically scans AI prompts and generated responses to identify, flag, and score harmful language across multiple categories (for example, hate speech, violence, profanity).

## Description

Uses a hybrid system of rules and machine learning to assign a toxicity confidence score (0–1) to content. High scores indicate a high probability of toxic content, allowing for automated blocking or flagging.

## Recommended Configuration

Enable "Toxicity Detection" in Einstein Setup. Make sure that the Models API is configured to pass toxicity flags and that scores are actively monitored via the Einstein Audit Trail in Data Cloud.

## Security Impact

Ensures that the AI does not generate biased, offensive, or legally compromising material.

## Business Impact

Safeguards brand reputation by preventing the AI from interacting inappropriately with customers or employees, while providing a defensible audit trail for HR and Legal compliance.

## Security Risk If Not Configured

Without active detection, the LLM may produce toxic hallucinations or respond to malicious prompts with harmful content that could be interpreted as the company’s official stance.

## Threat Scenarios

Prompt Injection: A user tricks the AI into generating a profane response. Toxic Output: The LLM inadvertently generates biased or violent instructions based on a complex user request.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Higher risk for customer-facing AI where unvetted toxic responses have immediate public visibility.

## Higher Risk When

Toxicity detection is bypassed in favor of lower latency, or when the system is used in unsupported languages where detection accuracy is significantly lower.

## Low Risk When

Toxicity detection is active, and admins regularly review the Audit Trail for toxic patterns and proactively block responses.

## Business and Integration Considerations

Toxicity detection adds a small amount of latency to the "Response Journey." Admins should set clear thresholds for what score (for example, >0.7) triggers an automatic block versus a simple warning.

## Security Health Review Guidance

Security Health Review scans the Einstein Trust Layer Setup to confirm that toxicity detection is enabled.

## Who Is Impacted

Compliance Officers, HR, Legal Teams, and any end-user interacting with generative AI features.
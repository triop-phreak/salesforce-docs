---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c63a515ea7325552cd655bbe1a919e8ddf652097d280051aad59e353010304a0
title: LLM Data Masking (Available for Non-Agentforce Generative AI) Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shr_llm_data_masking_available_for_non_agentforce_genai.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shr_llm_data_masking_available_for_non_agentforce_genai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1dc8b7300d2b1cae055f35e5e8a0f1a6ba0603c07c3db02244a98b8c3d0dffb0
description: Automatically identifies and masks sensitive data (PII, PCI, and so on) within a prompt before it is transmitted to an external Large Language Model (LLM).
products:
  - Security
release: "264"
---
# LLM Data Masking (Available for Non-Agentforce Generative AI) Control

Automatically identifies and masks sensitive data (PII, PCI, and so on) within a prompt before it is transmitted to an external Large Language Model (LLM).

## Control Name

Einstein Trust Layer - LLM Data Masking (Available for non Agentforce gen AI)

## Control Overview

Automatically identifies and masks sensitive data (PII, PCI, and so on) within a prompt before it is transmitted to an external Large Language Model (LLM).

## Description

Uses pattern matching and machine learning to replace sensitive entities (for example, names, emails, credit card numbers) with placeholders, which are de-masked only after the response returns to Salesforce.

## Recommended Configuration

Enable "LLM Data Masking" in Einstein Setup. Customize specific masking policies for all relevant entities (SSN, phone, email) based on your privacy and compliance requirements.

## Security Impact

Prevents sensitive data from being shared with LLM providers, to support compliance with global privacy regulations like GDPR and CCPA.

## Business Impact

Enables the safe adoption of gen AI for customer-facing and internal workflows without risking data residency violations or intellectual property leaks.

## Security Risk If Not Configured

Unmasked sensitive data (PII/PHI) is sent to the LLM provider (for example, OpenAI, Anthropic) in plaintext, potentially violating data processing agreements and organizational policies.

## Threat Scenarios

Data Leakage: A user inadvertently incorporates sensitive fields in the prompt.

## Estimated CVSS Score Range

Critical (9.0–10.0).

## Risk Impact Considerations

Risk is extreme for orgs in regulated sectors (Finance, Health) where sending a single unmasked record to an external cloud can trigger a mandatory breach notification.

## Higher Risk When

Gen AI users incorporate data from sensitive fields (for example, PII/ PCI data) in their prompts in most of the use cases.

## Low Risk When

Zero data retention (ZDR) is technically enforced with the external LLM providers, or internally hosted model is used to train the LLM developed by your company.

## Business and Integration Considerations

Masking can occasionally reduce the contextual accuracy of the LLM if too much data is obscured. Careful testing of prompt templates is required to balance security and utility.

## Security Health Review Guidance

Security Health Review audits the Einstein Trust Layer Setup to confirm that data masking is enabled.

## Who Is Impacted

Data privacy officers, AI developers, admins, and any users using Prompt Builder or Einstein Copilot features.
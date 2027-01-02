---
product: Release Notes
version: master
keywords: release notes, omni gateway, policies, google model armor guardrails
---

# Google Model Armor Guardrails Policy

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The Google Model Armor Guardrails policy evaluates OpenAI and Gemini format LLM prompts and
responses against a Google Cloud Model Armor template, blocking or redacting flagged content.

For configuration details, see
[Google Model Armor Guardrails Policy](../../../gateway/latest/policies-included-google-model-armor-guardrails).

## December 17, 2026

### What’s New

- Google Model Armor Guardrails policy implementation version 1.1.0 is now supported by Omni
  Gateway.

- Google Model Armor Guardrails policy definition version 1.1.0 is now supported by Omni Gateway.

- The policy now supports the **Metadata Server** authentication option, which obtains the Google
  OAuth 2.0 access token from the Google Cloud metadata server so that you don’t store a service
  account key in the policy configuration. Optionally, the policy can impersonate a target service
  account. **Metadata Server** works only when Omni Gateway runs on a Google platform that provides
  a metadata server, such as Google Kubernetes Engine (GKE), Compute Engine, or Cloud Run. The
  default, **Service Account Key**, is unchanged.

## October 15, 2026

### What’s New

- Google Model Armor Guardrails policy implementation version 1.0.0 is now supported by Omni
  Gateway.

- Google Model Armor Guardrails policy definition version 1.0.0 is now supported by Omni Gateway.

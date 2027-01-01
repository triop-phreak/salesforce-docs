---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d2b90cbcc3e984dc210d1d0e2b9b7c682a4d41be5b0b0e79abfc68fc577b19f
title: Understand the Tokens Per Minute Model Limit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_einstein_models_tpm_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_einstein_models_tpm_limit.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bb319f411d14ac04515e980dc986e893357909ccc6bead7403c74f97cc7e1b6
description: For service protection, there's a new tokens per minute (TPM) limit per org for each model. We measure an org's model usage against the sum of input and output tokens in one minute. If the TPM limit for a model is exceeded, an error is returned.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Understand the Tokens Per Minute Model Limit

For service protection, there's a new tokens per minute (TPM) limit per org for each model. We measure an org's model usage against the sum of input and output tokens in one minute. If the TPM limit for a model is exceeded, an error is returned.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Foundations or Agentforce 1 editions.

**When:** This change is available starting the week of April 20, 2026.

**How:** To see the TPM limit for each Salesforce-managed model, see [Large Language Model Limits](https://help.salesforce.com/s/articleView?id=ai.generative_ai_llm_limits.htm&language=en_US) in Salesforce Help.
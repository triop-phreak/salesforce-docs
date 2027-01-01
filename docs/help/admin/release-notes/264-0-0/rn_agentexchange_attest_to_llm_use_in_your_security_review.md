---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6240d193fb3845824ace0c51869b93651cc4b2e104ea5e14e87ac4bcbfef03ba
title: Attest to LLM Use in Your Security Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentexchange_attest_to_llm_use_in_your_security_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentexchange_attest_to_llm_use_in_your_security_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8be9b44318802421ee66c310995cf587f82945f56eb9f3dc7033c1974d88e72
description: List the third-party large language model (LLM) providers your solution uses when you submit your security review. You no longer must submit a separate legal document for the attestation. Previously, the attestation started after Product Security found an LLM call, and the review waited on that document.
products:
  - Cross Cloud
release: "264"
---
# Attest to LLM Use in Your Security Review

List the third-party large language model (LLM) providers your solution uses when you submit your security review. You no longer must submit a separate legal document for the attestation. Previously, the attestation started after Product Security found an LLM call, and the review waited on that document.

**Where:** This change applies to the AgentExchange Partner Console.

**When:** This change is available on December 15, 2026.

**How:** In Partner Console, open your security review and go to **Add Technical Details**. In **AI and LLM Use**, indicate whether your solution calls third-party LLM APIs directly.

If it does, select **Yes**, add one or more providers, confirm the Zero Data Retention and Zero Data Training (ZDR/ZDT) statements, and enter your job title. A Yes answer requires at least one provider and a job title.

If your solution doesn't call third-party LLM APIs directly, select **No**.

Partner Console records your name, email, company, and the attestation date with your submission.
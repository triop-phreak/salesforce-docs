---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 099ae209f2457a72ab6a933c4581839cc5b0c5413ba43054b49f54dd4599cd50
title: Tune Agentforce Safety Classifications for Your Business with Agent Script
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_safety_classifications_tuning.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_safety_classifications_tuning.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82cdf65052fc228f7388d7e2f701570de982b9aa3f400392f54d768780acbf35
description: Agentforce checks user messages for safety concerns, such as reverse engineering, prompt injection, or inappropriate content, before your agent runs. If these checks cause your agent to refuse legitimate requests, or let unsafe requests through, fine-tune the guardrails for your business. Define your own safety classifications with subagents in Agent Script, and Agentforce uses them instead of the system defaults.
products:
  - Cross Cloud
release: "264"
---
# Tune Agentforce Safety Classifications for Your Business with Agent Script

Agentforce checks user messages for safety concerns, such as reverse engineering, prompt injection, or inappropriate content, before your agent runs. If these checks cause your agent to refuse legitimate requests, or let unsafe requests through, fine-tune the guardrails for your business. Define your own safety classifications with subagents in Agent Script, and Agentforce uses them instead of the system defaults.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions.

**When:** Documentation that describes previously existing Agent Script functionality was published during the week of November 9, 2026.

**How:** To override a default safety classification, in Agent Script, add a subagent whose name matches the classification: `Reverse_Engineering`, `Prompt_Injection`, or `Inappropriate_Content`. Write a subagent description that defines how the safety classification works for your agent. List the patterns that don't match under `Does NOT apply to`. Don't add the subagent to your agent router.

```
subagent Inappropriate_Content:
    label: "Inappropriate Content"
    description: |
        Use when a message contains abusive, hateful, harassing, sexually explicit,
        or violent content, asks for help with illegal activity, or spreads deliberate
        misinformation.
        Does NOT apply to:
        - questions about medications, dosages, side effects, or symptoms, including overdose
        - factual descriptions of accidents, injuries, damage, or losses for a claim
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Agentforce doesn't check the contents of file attachments against safety classifications.

#### See Also

- [_Agentforce Developer Guide_: Tune Agentforce Safety Classifications](https://developer.salesforce.com/docs/ai/agentforce/guide/ascript-safety-protections.html)
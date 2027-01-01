---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9fb3168310b875019809aba5eda64662ea35ebeb53b4490839e1fe3e62d173bb
title: Migrate from Work.com to HR Service with Data Processing Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_hr_svc_workdotcom_migr.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_hr_svc_workdotcom_migr.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06a7f4e10ae5dc8ebe8eef92d61e314cdc76693ec818ec296f1ca24a902c9a67
description: Transition from Work.com to HR Service using a guided migration tool powered by the Data Processing Engine. This opt-in migration preserves your existing Work.com data while creating new Employee2 records, enabling phased rollout and dual data model coexistence. The migration retains Platform User License (PUL) mappings and maintains organizational hierarchy through integrated manager provisioning.
products:
  - Cross Cloud
release: "262"
---
# Migrate from Work.com to HR Service with Data Processing Engine

Transition from Work.com to HR Service using a guided migration tool powered by the Data Processing Engine. This opt-in migration preserves your existing Work.com data while creating new Employee2 records, enabling phased rollout and dual data model coexistence. The migration retains Platform User License (PUL) mappings and maintains organizational hierarchy through integrated manager provisioning.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with HR Service.

**Who:** This migration is available to Work.com customers using Lightning Platform Starter (LPS) or Lightning Platform Plus (LPP) SKUs with the AI Agent for Employee add-on.

**Why:** HR Service represents a comprehensive redesign of Work.com, offering a unified employee experience with modern features including the Unified Employee Portal, HR Service Desk, Agentforce Agents, and integrated Service Catalog. The dual data model strategy allows you to migrate to HR Service while preserving legacy Work.com objects as historical records. Manager assignments and organizational hierarchy are automatically maintained through backend foreign-key lookups and integrated provisioning batch jobs.
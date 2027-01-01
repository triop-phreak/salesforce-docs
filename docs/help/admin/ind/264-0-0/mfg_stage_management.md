---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 608c0bb9dc6e9892ac2b3fb868d88767cbc3923413a6a881b61c08b6236e9726
title: Stage Management for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_stage_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_stage_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 06b7865bf2634f82897d380320f1faf6810634233305bb1e8651250d1105e202
description: Helps manufacturers move complex records through controlled lifecycle stages after required work, criteria, and approvals are complete.
products:
  - Manufacturing
release: "264"
---
# Stage Management for Manufacturing Cloud

Helps manufacturers move complex records through controlled lifecycle stages after required work, criteria, and approvals are complete.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Use Case

A manufacturer runs recalls and field inspections across a large installed base. Each campaign moves through identification, appraisal, approval, remediation, and closure. Stage Management defines the stages, required tasks and criteria, authorized users, and permitted transitions.

**Impact:** Give service and commercial teams a controlled, auditable process for critical records and automate handoffs between stages.

## Key Features

Stage Management gives you control over how records advance through their lifecycle:

- Stage definitions: Map out each stage a record moves through and the criteria it must meet to advance — for example, a product service campaign that flows through Identification → Appraisal → Approval → Remediation → Closure, where a record can't leave Appraisal until an inspection score is recorded.
- Transition controls: Require the right work to be done before a record moves forward, and lock down the order of stages — for example, an asset can't jump from Identification straight to Remediation without passing Approval first.
- Authorized transitions: Grant stage-change authority to specific users or queues — for example, only the Compliance queue can approve the move into Remediation, so unauthorized users can't advance high-value records prematurely.
- Automation: Fire the right process automatically as a record changes stage — for example, launch an Omniscript to schedule a field inspection when an asset enters Appraisal, or trigger an integration definition to notify an external system at Closure.

## Supported Objects

- Asset
- Fleet
- Appraisal
- Appraisal Item
- Product Service Campaign Group Definition
- Product Service Campaign Group Definition Causal Item

To learn how to set up and configure Stage Management, see [Stage Management](https://help.salesforce.com/s/articleView?id=ind.stage_management.htm&language=en_US&type=5).
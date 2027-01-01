---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a9be3ec8c4baa9c43f0ffd7225a0aefdd7357923b998a3f69479fe3f60ee257
title: Considerations for Multi-Resource Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_multiresource_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_multiresource_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d306e5c50bbce198c5a7783e59b70103e93cd201d3a2a8a5ebcd99aa2682c9e
description: In multi-resource scheduling, a primary service resource anchors the appointment and must be marked required. The primary service resources are the only service resources whose skills are matched to the skill requirements for an appointment. Other required service resources are matched to the appointment based on their availability and the primary resource’s service territory. Resources not marked required are considered optional.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Considerations for Multi-Resource Scheduling

In multi-resource scheduling, a primary service resource anchors the appointment and must be marked required. The primary service resources are the only service resources whose skills are matched to the skill requirements for an appointment. Other required service resources are matched to the appointment based on their availability and the primary resource’s service territory. Resources not marked required are considered optional.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

This table summarizes how matching is done for different types of service resources when multi-resource scheduling is enabled.

Service Resource Types in Salesforce Scheduler    
| Matches On | Primary Service Resource | Required Service Resource | Optional Service Resource |
| --- | --- | --- | --- |
| Skill Requirements | Yes | No | No |
| Service Territory | Yes | Yes | No |
| Availability in Time Slots | Yes | Yes | No |

When anonymous scheduling is enabled, Salesforce Scheduler automatically selects a service resource for an appointment. As a result, even if multi-resource scheduling is enabled, Salesforce Scheduler can’t assign multiple resources to an anonymous appointment.
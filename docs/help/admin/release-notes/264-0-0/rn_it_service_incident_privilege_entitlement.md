---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a7f0513b35f592a53f59190309e60931f15de780d515870d7570d37aa8ca7a10
title: Accelerate Support for VIP Employees with Automatic Entitlement Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_service_incident_privilege_entitlement.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_incident_privilege_entitlement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a969e138480e105f816655052b7b495773c6e4f8b540898a7cd34da541be76aa
description: Ensure high-priority employees such as VIPs receive faster support by automatically assigning entitlements to incidents reported by them. A flow checks the reporting employee's service management privileges and applies the appropriate entitlement to the incident. If the reporting employee has a service management privilege tagged as VIP, the entitlement allows faster SLA response and resolution times for your most important users.
products:
  - Cross Cloud
release: "264"
---
# Accelerate Support for VIP Employees with Automatic Entitlement Assignment

Ensure high-priority employees such as VIPs receive faster support by automatically assigning entitlements to incidents reported by them. A flow checks the reporting employee's service management privileges and applies the appropriate entitlement to the incident. If the reporting employee has a service management privilege tagged as VIP, the entitlement allows faster SLA response and resolution times for your most important users.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Agentforce IT Service Management. Person Accounts must be enabled in your org.

**Who:** Users must have the Assign Service Management Privilege User permission to assign or remove privileges for employees.

**How:** Create a new flow from the Assign Incident Entitlement Based on Privilege template. In the Update Incident element, specify the Entitlement ID to assign to incidents from employees with VIP privileges. Save and activate the flow. The flow runs automatically when an incident is created or updated without an entitlement.
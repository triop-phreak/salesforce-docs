---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 511ff4e4e5814894c75a2e1cf19949532343ebac771a715c42ec29bfd86cd675
title: Enforce IT Compliance Policies with Prebuilt Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_service_cmpl_oob_controls.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_cmpl_oob_controls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18e20c08374e85b6936382ad0344decc80488665c45695f2f28a426f22cfac5d
description: Install prebuilt compliance controls that enforce common IT service management checks on incidents and change requests, with no rules or flows to build. Each control ships with its Business Rules Engine expression set, validation procedure, and record-triggered flow, so your organization can start enforcing policies in minutes and stay consistent across implementations.
products:
  - Cross Cloud
release: "264"
---
# Enforce IT Compliance Policies with Prebuilt Controls

Install prebuilt compliance controls that enforce common IT service management checks on incidents and change requests, with no rules or flows to build. Each control ships with its Business Rules Engine expression set, validation procedure, and record-triggered flow, so your organization can start enforcing policies in minutes and stay consistent across implementations.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Agentforce IT Service where IT Compliance is enabled.

**Why:** Compliance teams usually have to design rule logic, validation steps, and automation from scratch before a single policy is enforced. With prebuilt controls, you get tested checks out of the box, such as requiring a detailed resolution summary before a major incident is closed, or requiring a reviewer and a risk and impact analysis before a change request is approved. You can extend the shipped controls to match your own policies.

**How:** In Setup, go to Salesforce Go, select IT Compliance Controls, choose the controls you want, and install them. For each control, activate the control version, map the business context to the validation procedure in Configure Procedure, and then submit and activate the validation procedure version. After you activate a control, users who save a record that doesn't meet it, such as closing a major incident with a resolution summary under 30 characters, see a compliance check error and can't save until they fix the record.
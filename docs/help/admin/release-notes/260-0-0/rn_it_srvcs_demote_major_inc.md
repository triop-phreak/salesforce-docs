---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af25e3b626a84cc7b067d3368e58169252106854ac870de9a635e409902125de
title: Demote Major Incidents When Business Impact Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_it_srvcs_demote_major_inc.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_srvcs_demote_major_inc.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9773e937a4944ba287ba4e8abe1006bec46d523858e25a7e6a3a78581a05d18
description: Maintain flexibility in your support processes by de-escalating major incidents when impact and severity decrease. Authorized users can demote a major incident back to a standard incident without disrupting existing approval work items or ongoing resolution efforts. Align your IT help desk's response with the actual business needs, and allow for dynamic adjustments as situations stabilize.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Demote Major Incidents When Business Impact Changes

Maintain flexibility in your support processes by de-escalating major incidents when impact and severity decrease. Authorized users can demote a major incident back to a standard incident without disrupting existing approval work items or ongoing resolution efforts. Align your IT help desk's response with the actual business needs, and allow for dynamic adjustments as situations stabilize.

**Where:** This change applies to Lightning Experience in Unlimited, Enterprise, and Performance Editions with Agentforce IT Service.

**Who:** To manage major incidents, you need the Major Incident Fulfiller permission set group.

**How:** On an incident record that’s marked as a major incident, click **Demote Major Incident**. The record is then treated as a standard incident but can be promoted or proposed as a major incident if the situation escalates again. A banner is displayed on the incident record to notify the incident owner and stakeholders about the status change.
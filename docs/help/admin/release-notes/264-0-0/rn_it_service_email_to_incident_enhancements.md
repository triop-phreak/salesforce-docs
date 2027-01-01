---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d040b5e86ff3e0d79b069aeff1483be8c8f540653d48c7ca8ec75f0e2aa572e
title: Enhance Email-to-Incident with Rich Content, Templates, and Error Handling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_service_email_to_incident_enhancements.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_email_to_incident_enhancements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24821bbabcc831f30b39ba1be369e5cb96b744a96a4d38e8630347497bc5a04d
description: Create and respond to incidents via email with enterprise-grade features including rich HTML support, email templates with merge fields, automatic draft saving, scheduled sending, and intelligent error handling. These enhancements reduce manual work and help IT teams with reliable incident resolution even during high-volume periods or system issues.
products:
  - Cross Cloud
release: "264"
---
# Enhance Email-to-Incident with Rich Content, Templates, and Error Handling

Create and respond to incidents via email with enterprise-grade features including rich HTML support, email templates with merge fields, automatic draft saving, scheduled sending, and intelligent error handling. These enhancements reduce manual work and help IT teams with reliable incident resolution even during high-volume periods or system issues.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Agentforce IT Service Management.

**Why:** Configure default email templates per routing address with incident-specific merge fields for personalized responses and add HTML content and embed images in incident descriptions. Email drafts automatically save every 30 seconds, and you can schedule replies for future delivery. Enhanced error handling includes duplicate detection from the same email, fallback queue routing, configurable over-limit actions, authorized sender allowlisting, and automatic retry for transient failures. Email address verification is now required to prevent routing conflicts, and automatic failover ensures reliability if external email providers become unavailable.

**How:** On the Email-to-Incident page in Setup, select or deselect **Display HTML email in incidents**, **Save unfinished replies as drafts**, **Notify external senders about processing errors**, **Place user signature above the latest email**, and **Enable rich text for incident descriptions**. Specify values for Unauthorized sender action, Email rate limit exceeded action, and Default incident owner.
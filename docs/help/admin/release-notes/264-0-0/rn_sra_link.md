---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db5d711c87319792ffee7cd443849e2c052680f2de424aded848ed546a3fcc7a
title: Access Resources Linked in Guidance Plan Steps with Clickable URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_link.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_link.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5d74d3ee43b2b8474fe786b758556117c3d472fb8df6e4384bd8c72f9436711
description: Service reps can now click hyperlinks directly within guidance plan steps to access external resources, training materials, or corporate policies. Links included in your subagent instructions or knowledge articles are now easily accessible in plan steps as clickable links that open automatically in a new tab.
products:
  - Cross Cloud
release: "264"
---
# Access Resources Linked in Guidance Plan Steps with Clickable URLs

Service reps can now click hyperlinks directly within guidance plan steps to access external resources, training materials, or corporate policies. Links included in your subagent instructions or knowledge articles are now easily accessible in plan steps as clickable links that open automatically in a new tab.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Einstein for Service, Agentforce for Service, and Agentforce 1 add-on licenses. This feature requires the Service Planner Add-on license.

**Feature Support:** This feature is supported in Service Assistant for Case with guidance plans.

**When:** This feature is available starting June 30, 2026.

**Why:** Previously, service plans showed URLs as plain text, which required service reps to manually copy and paste the text URL into a separate tab. Now, resources that contain hyperlinks in your subagent instructions and knowledge articles are easily accessible to service reps in plan steps.

**How:** This feature is enabled automatically. No setup is required. Links embedded in your subagent instructions or knowledge articles using the full URL (`https://example.com`) or as anchor links (`<a href="https://example.com">click here</a>`) show as hyperlinks in plan steps. Links in subagent instructions and knowledge articles are automatically trusted and always render as hyperlinks. Any URL that isn't explicitly registered in your organization's Trusted URLs list shows as plain text in a service plan step.

![Service Assistant for Messaging](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_links.png)
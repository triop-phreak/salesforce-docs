---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 022faa9b919f499e15cc4711bc066f96534cec399327460d2cac711f3be289c2
title: Capture Program-Specific Details During Benefit Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_aps_benefit_mgmt_capture_program_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_aps_benefit_mgmt_capture_program_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f238055a23b75f725e992994a3c8193fc1d4e50366edf3f3c72adc01fcd00fbf
description: Collect specialized, program-specific information during guided application flows. Some programs require details that a standard intake form doesn't capture, and dynamic Omniscript components gather exactly what each program needs. Complete, accurate submissions reduce the delays and denials that come from missing information.
products:
  - Cross Cloud
release: "264"
---
# Capture Program-Specific Details During Benefit Applications

Collect specialized, program-specific information during guided application flows. Some programs require details that a standard intake form doesn't capture, and dynamic Omniscript components gather exactly what each program needs. Complete, accurate submissions reduce the delays and denials that come from missing information.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where Agentforce Public Sector is enabled.

**Why:** Benefits such as the Supplemental Nutrition Assistance Program (SNAP) need specific information to be processed correctly and on time. For example, it's important to know who in the household prepares meals together. Without this information, applications can be incomplete or incorrect, which leads to delays and denials.

**How:** Admins use prebuilt Data Mappers, FlexCards, and Integration Procedures to automatically ask for and store extra applicant responses in the data model. These default Omniscript artifacts collect and store all necessary information accurately, which simplifies the application process.
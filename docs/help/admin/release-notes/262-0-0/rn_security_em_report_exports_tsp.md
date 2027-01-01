---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 182ca97fb4b85730e286bc3ebb62d7baf9988cad3017528382386540a53fe1d2
title: Report Export Transaction Security Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_security_em_report_exports_tsp.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_em_report_exports_tsp.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f5aa1b09c9f451f9eaf7cdcc68947f892f1d263bc41f542be1315fd9b5922a4e
description: A new Transaction Security Policy (TSP) is available to enhance data protection across all orgs. This policy monitors report events and triggers Step-up Authentication if a user attempts to export more than 10,000 records through the user interface.
products:
  - Cross Cloud
release: "262"
---
# Report Export Transaction Security Policy

A new Transaction Security Policy (TSP) is available to enhance data protection across all orgs. This policy monitors report events and triggers Step-up Authentication if a user attempts to export more than 10,000 records through the user interface.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** Initially, the new policy is disabled by default. In July, it will be enabled by default for all existing and new customers. Admins can disable or edit the policy at any time to fit their specific security requirements.

**Who:** This change is available to users with the Event Monitoring or Salesforce Shield license.
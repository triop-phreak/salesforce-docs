---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75c9946220564fc77bede664e9bfb31387806516a2c3d5ac5873a750af39292c
title: Update the Status of Multiple Clauses at Once
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_service_cmpl_bulk_clause_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_cmpl_bulk_clause_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 306ff9efc000c156df5a00bb6b1fe387552d093b131aef1b876f900934dc8546
description: Change the status of many regulation or policy clause versions in a single action, instead of updating each one manually. Moving clauses through their lifecycle one at a time is slow and error-prone. Bulk status updates let you advance multiple clauses through their lifecycle—for example, from Draft to Review to Approved to Published—with one selection and confirmation.
products:
  - Cross Cloud
release: "264"
---
# Update the Status of Multiple Clauses at Once

Change the status of many regulation or policy clause versions in a single action, instead of updating each one manually. Moving clauses through their lifecycle one at a time is slow and error-prone. Bulk status updates let you advance multiple clauses through their lifecycle—for example, from Draft to Review to Approved to Published—with one selection and confirmation.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Regulation Management and Policy Management are enabled.

**How:** From the Regulation Clause Versions or Policy Clause Versions list view, select multiple clause versions, choose the target status from the menu, and confirm in the dialog. A progress bar shows the status of the bulk update, and invalid transitions are blocked.
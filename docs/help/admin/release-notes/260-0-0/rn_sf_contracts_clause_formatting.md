---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3e54380842d287927b22bfb0dc1ab6d6c050fd1ed48624982ff00299eae1fa9
title: Preserve Formatting When Inserting Clauses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_sf_contracts_clause_formatting.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sf_contracts_clause_formatting.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09a3e84e175370a6c40cd602c7b9feb9f578bf03cd4327e7582173050d84641b
description: Clauses now retain their defined indentation, line spacing, lists, fonts, and other rich text formatting defined in the clause library when inserted into a document. Previously, inserting clauses into a Microsoft 365 template and contract document caused the document styles to override the clause’s original formatting.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Preserve Formatting When Inserting Clauses

Clauses now retain their defined indentation, line spacing, lists, fonts, and other rich text formatting defined in the clause library when inserted into a document. Previously, inserting clauses into a Microsoft 365 template and contract document caused the document styles to override the clause’s original formatting.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced license, or with the Salesforce Contracts license.

**Why:** Earlier template designers and contract authors had to fix alignment and formatting manually during template designing and contract editing, leading to inconsistent clause presentation. This enhancement preserves clause formatting unless authors or designers intentionally change it, reducing rework and keeping clause content consistent across templates and documents.
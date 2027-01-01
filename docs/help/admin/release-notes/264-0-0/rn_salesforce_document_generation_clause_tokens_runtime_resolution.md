---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ff4bab366a16aa47824c26141f9f41483d7ff280d863d92d877e5c89a92c4279
title: Eliminate Manual Template Updates When Clause Content Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_salesforce_document_generation_clause_tokens_runtime_resolution.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_document_generation_clause_tokens_runtime_resolution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dac1fc9a3c4cbbc1c5a210f49107096d800a90dda12803b6ea2c40e3425832c9
description: Avoid manual updates when clause language and terms change. Apply clause tokens to a document template to make sure that every generated document uses the current approved content. Then when a clause changes, the generated documents automatically include the updated content.
products:
  - Cross Cloud
release: "264"
---
# Eliminate Manual Template Updates When Clause Content Changes

Avoid manual updates when clause language and terms change. Apply clause tokens to a document template to make sure that every generated document uses the current approved content. Then when a clause changes, the generated documents automatically include the updated content.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Cloud, formerly Revenue Cloud, with the Revenue Events Starter Pack license, and the Revenue Cloud Advanced or Revenue Cloud Billing license.

**Who:**DocGen Designer with Clause Management Permissions.

**How:** Copy the clause template version identifier or latest clause template identifier into your document template where you want the clause to appear. When you generate a document, clause tokens resolve at run time.
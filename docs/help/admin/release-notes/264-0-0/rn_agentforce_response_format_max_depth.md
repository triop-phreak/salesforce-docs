---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b6b9d30be4532d4b7d9db12420a2e7d8a4a09f0f8ed5e57af4dd0aaf3b16b17e
title: Limit Response Format Inputs to 8 Nested Layers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_agentforce_response_format_max_depth.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_agentforce_response_format_max_depth.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3735ab9f4efde5841a01d8085f154555f2d29bfe0218df06f24f13ee20a5466
description: A response format input that nests deeper than 8 layers now fails with the response-format-input-max-depth error. To fix the error, flatten the input to 8 or fewer layers.
products:
  - Cross Cloud
release: "264"
---
# Limit Response Format Inputs to 8 Nested Layers

A response format input that nests deeper than 8 layers now fails with the `response-format-input-max-depth` error. To fix the error, flatten the input to 8 or fewer layers.

**Where:** This change applies to response formats in a `connection` block. It doesn’t apply to inputs that use a messaging component or a Lightning web component.

**When:** This change took effect the week of November 9, 2026.
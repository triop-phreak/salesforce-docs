---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fe8be5f85461a0142195452591557690aa263a766a8475af9292f39118009f2
title: Provide Clear Feedback on Cart Operations with Transient Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_transient_cart_messages.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_transient_cart_messages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81483ac3003a59b2aedf3ef89f46fb1bf76651f3eecf32ee3d48dccd3959b656
description: Receive immediate, custom feedback when your sales reps update quote line items in the Enterprise Sales Management cart. Clear warning, error, and success messages explain why an operation succeeded or violated a business rule. If cardinality, attribute, validation, or pricing errors occur, reps can view the custom error details and continue updating the cart, but they can't submit the cart until they resolve all errors, keeping workflows clean, focused, and accurate.
products:
  - Cross Cloud
release: "264"
---
# Provide Clear Feedback on Cart Operations with Transient Messages

Receive immediate, custom feedback when your sales reps update quote line items in the Enterprise Sales Management cart. Clear warning, error, and success messages explain why an operation succeeded or violated a business rule. If cardinality, attribute, validation, or pricing errors occur, reps can view the custom error details and continue updating the cart, but they can't submit the cart until they resolve all errors, keeping workflows clean, focused, and accurate.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** Configure pre-hooks to validate requests and block errors, or configure post-hooks to enrich payloads. Use these hooks to populate the `messages` array in the `multiEditCartItems` API response with validation errors, success messages, or custom warnings.
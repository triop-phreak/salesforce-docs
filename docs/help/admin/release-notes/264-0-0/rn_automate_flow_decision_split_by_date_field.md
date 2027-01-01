---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1cbf0f816454196d04a3a23d77a00e758a08c7dd3e2aa6ee6c2936ba448a273
title: Split Flow Paths by Date or Field Value Without Expressions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_decision_split_by_date_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_decision_split_by_date_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b54ad8d11bee3de8cb25199bada4e23c8e3da8309c7f0472b343fce9a58f9a16
description: Use the Split by Date and Split by Field Value decision types to route individuals based on common conditions without building expressions. Choose a field to determine the split, define your paths, and configure values by using simple inline pickers.
products:
  - Cross Cloud
release: "264"
---
# Split Flow Paths by Date or Field Value Without Expressions

Use the Split by Date and Split by Field Value decision types to route individuals based on common conditions without building expressions. Choose a field to determine the split, define your paths, and configure values by using simple inline pickers.

**Where:** This change applies to Lightning Experience in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** Marketers frequently want to route paths based on a simple value like the date, but the standard Decision element required manually writing expressions or formulas. These split types reduce the steps and expertise required.

**How:** From Flow Builder, add a Decision element to your flow. Select **Split by Field Value** to route based on a field value, or select **Split by Date** to route based on the current date. Define your paths and configure values with the inline picker.
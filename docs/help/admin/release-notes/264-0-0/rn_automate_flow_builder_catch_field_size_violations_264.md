---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e8f92b41a154adabf8da84384dbfc20ee9ddf70490b539cd55b1f187a2addfa
title: Catch Field Length Violations When You Save a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_flow_builder_catch_field_size_violations_264.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_catch_field_size_violations_264.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ad705099d8100f593e8e06933dba1e811c0e6c4bd7a525721a914bb20807ffc
description: Avoid run-time failures by validating field length constraints when you design and save a flow. If a Create Record or Update Record element sets a record field to a text value that's too long, Flow Builder shows a warning. By identifying the specific field and the value that exceeds the limit, this validation helps you catch configuration errors before they cause run-time failures.
products:
  - Cross Cloud
release: "264"
---
# Catch Field Length Violations When You Save a Flow

Avoid run-time failures by validating field length constraints when you design and save a flow. If a Create Record or Update Record element sets a record field to a text value that's too long, Flow Builder shows a warning. By identifying the specific field and the value that exceeds the limit, this validation helps you catch configuration errors before they cause run-time failures.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Performance, Unlimited, and Developer editions.

**How:** In Flow Builder, save a flow that contains a Create Records or Update Records element. If the element sets a record field to a value exceeding its maximum length, Flow Builder shows a warning in the validation panel. Flow Builder still saves the flow, but the flow fails when your users run it. Update the flagged element with a shorter value or use a variable instead of a fixed text value, then save again to clear the warning. The validation checks only Create Records or Update Records elements that use fixed text values. The validation doesn't support variable references or other resources, because it can't determine their values until the flow runs.
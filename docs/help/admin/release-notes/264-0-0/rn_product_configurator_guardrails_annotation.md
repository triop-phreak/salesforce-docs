---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee7f54eef8ee738fc2c87444372e5d46c8cb879529c22a6e8c8c223c74baaa90
title: Prevent Constraint Conflicts When Sharing Attributes and Relations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_product_configurator_guardrails_annotation.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_configurator_guardrails_annotation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7742bccdd29ba6d629a73a2914f49d43f0114d0dff18254b5716c66906f1cb2
description: Prevent the constraint engine from altering specified attributes or relations when it satisfies a constraint. Use the guardrails annotation in a constraint to define protections at the constraint level, instead of on individual attributes and relations. Annotating the constraint prevents conflicts with other constraints that share the same elements.
products:
  - Cross Cloud
release: "264"
---
# Prevent Constraint Conflicts When Sharing Attributes and Relations

Prevent the constraint engine from altering specified attributes or relations when it satisfies a constraint. Use the guardrails annotation in a constraint to define protections at the constraint level, instead of on individual attributes and relations. Annotating the constraint prevents conflicts with other constraints that share the same elements.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, with the Revenue Cloud Growth or the Revenue Cloud Advanced license.

**How:** Add the `guardrails` annotation to a constraint, and list the attributes or relations to protect.

#### See Also

- [_Revenue Management Developer Guide_: guardrail Annotation](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/cml_annotation_example_guardrails.htm)
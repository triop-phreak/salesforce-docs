---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 838caf52f1048888285104ce81931975ae71fe88742876a3401f5e65bff9f0b5
title: Parent-Child Hierarchy in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_parent_child_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_parent_child_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09d263c7aa30f6fd1df648acf4fd01b7353ac6347b98bc2ec47db3361ef378f5
description: A parent-child tag hierarchy organizes tags in a logical, multi-level structure, where broader, general tags (parents) are linked to more specific, detailed tags (children).
products:
  - Data 360
release: "264"
---
# Parent-Child Hierarchy in Data 360

A parent-child tag hierarchy organizes tags in a logical, multi-level structure, where broader, general tags (parents) are linked to more specific, detailed tags (children).

This hierarchical approach standardizes tagging, improves clarity, and enables scalable policy application across related data elements. For example:

- Personal Information (Parent Tag)
    - Email Address (Child Tag
    - Phone Number (Child Tag)
    - Home Address (Child Tag)

Tag hierarchies standardize data labeling across your organization and support inheritance. When you assign a parent tag to an object, its related child tags can be included as part of the classification to make it easier to apply policies at scale. If you assign a child tag to an object, the corresponding parent tag is automatically applied, and any policies linked to the parent tag are enforced. However, if you assign only the parent tag, policies tied to child tags aren’t enforced unless you explicitly add those child tags to the object.
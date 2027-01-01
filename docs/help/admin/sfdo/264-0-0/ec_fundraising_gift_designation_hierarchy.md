---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73bf4571fbecc651c0bb5f5c4228051518934d965b6c3a6ea4062fa99d11d7a8
title: Gift Designation Hierarchy in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_gift_designation_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_gift_designation_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 566eb35310bb66626ebe890dc51105d91751a83f4ecba787b739595a9d7fa6fe
description: Hierarchical logic determines how gift commitments inherit gift default designations. Hierarchical logic also determines how gift transactions inherit gift transaction designations. You can manually override these designations.
products:
  - Education Cloud
release: "264"
---
# Gift Designation Hierarchy in Education

Hierarchical logic determines how gift commitments inherit gift default designations. Hierarchical logic also determines how gift transactions inherit gift transaction designations. You can manually override these designations.

This hierarchy applies only to gift transactions created through gift entry and the manage designations flows. This hierarchy doesn’t affect designations for gift transactions created another way. If gift default designations or gift transaction designations aren’t defined, then the gift amounts automatically allocate to the org-wide designation. If the total percentage of allocations at any hierarchical level is less than 100%, then the remaining percentage also allocates to the org-wide designation.

## Gift Default Designation Inheritance Hierarchy

Gift default designations are inherited from these sources, in the order of their availability.

- The opportunity associated with the commitment
- The campaign associated with the commitment
- The org-wide default designation

## Gift Transaction Designation Inheritance Hierarchy for Transactions Created During Gift Entry

Gift transaction designations are inherited from the gift default designations defined for these sources, in the order of their availability.

- The campaign associated with the gift transaction
- The commitment
- The opportunity associated with the commitment
- The campaign associated with the commitment
- The org-wide default designation

## Gift Transaction Designation Inheritance Hierarchy for Gift Entries

For one-time gift entries, the default gift transaction designations are inherited from the campaign, if available. Otherwise, the gift amounts are allocated to the org-wide default designation during gift processing.

For gift entries associated with a matched commitment, the default gift transaction designations are inherited from these sources, in the order of their availability.

- Gift transaction designations defined for the selected gift transaction
- Gift default designations that are defined for:
    
    - The campaign associated with the gift transaction
    - The matching commitment
    - The opportunity associated with the matching commitment
    - The campaign associated with the matching commitment
    - The org-wide default designation
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note If you override the campaign when you create the gift entry, then gift entry's gift default designations are inherited and the hierarchical logic doesn't apply.

## SEE ALSO

[Parent-Child Data Skew](https://developer.salesforce.com/docs/atlas.en-us.draes.meta/draes/draes_object_relationships_parent_child_data_skew.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 262e2cf401462c3753a19c87493c9cd6345932474e533929d78f1ec311de8102
title: Use Custom and Custom Collection Types in Invocable Action Output Parameters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_actions_use_custom_collection_types_invocable_action_output_params.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_actions_use_custom_collection_types_invocable_action_output_params.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f5209b28dc55458ad3049ac45d94cd2bad610d281986c30409d0e752b060d5c
description: Simplify complex data structures in flows by using Custom and Custom Collection types for output parameters in invocable actions. Custom and Custom Collection types support sObject types, Apex-defined types, and other Custom type fields. Using Custom types instead of custom Apex actions reduces the number of Apex-based actions Flow Builder loads, which improves Flow Builder load performance.
products:
  - Cross Cloud
release: "262"
---
# Use Custom and Custom Collection Types in Invocable Action Output Parameters

Simplify complex data structures in flows by using Custom and Custom Collection types for output parameters in invocable actions. Custom and Custom Collection types support sObject types, Apex-defined types, and other Custom type fields. Using Custom types instead of custom Apex actions reduces the number of Apex-based actions Flow Builder loads, which improves Flow Builder load performance.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Essentials, Pro Suite, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** This solution provides a scalable way to work with complex data while staying within the Apex governor limits defined for your org. You can’t create resources of the Custom or Custom Collection type.
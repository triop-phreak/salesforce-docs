---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1c59051a4f43b384703947f690de1ad923c94cfeac643b7b58cd29200a18163
title: User Access on the Swarm Member Contribution Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_user_access_on_the_swarm_member_contribution_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_user_access_on_the_swarm_member_contribution_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca8659977f8f70ed1a77e67d9b775fe9a7becc09f262042b7b84bc3f324b5338
description: When you turn on Contribution Analysis, the contribution fields are added to the Swarm Member object, but aren't visible yet. To make them visible to users, set up field-level security using permission sets.
products:
  - Service Cloud
release: "264"
---
# User Access on the Swarm Member Contribution Fields

When you turn on Contribution Analysis, the contribution fields are added to the Swarm Member object, but aren't visible yet. To make them visible to users, set up field-level security using permission sets.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note If users don’t see the contribution fields on the Swarm Member page, verify that the fields are added to the Swarm Member page layout.

- **[Contribution Fields on the Swarm Member Object](https://help.salesforce.com/s/articleView?id=service.service_contribution_fields_on_the_swarm_member_object.htm&release=264.0.0&type=5)**  
    Contribution Analysis adds fields to the Swarm Member object. Different entities populate these fields. The field labels in the object and user interface can differ.
- **[Set Field-Level Security with a Permission Set](https://help.salesforce.com/s/articleView?id=service.service_set_field_level_security_with_a_permission_set.htm&release=264.0.0&type=5)**  
    To assign field-level security on the Swarm Member object, add a permission set for reviewers and viewers. To assign different permissions for each group, create separate permission sets. Although you can set field-level security on profiles from Object Manager, Salesforce recommends using permission sets.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 51fb5c79e86b29482e6f426ef473492e08bc988e9fbb41cfa17d2ef88bd965ae
title: Policy Types in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_policy_types_in_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_policy_types_in_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 403c5d0d02f5836b70c1a35ed2450cd98e348b6889a9223fdb40760b9ed84e57
description: "Data 360 offers two policy categories in data governance: role-based access control (RBAC) and attribute-based access control (ABAC)."
products:
  - Data 360
release: "264"
---
# Policy Types in Data 360

Data 360 offers two policy categories in data governance: role-based access control (RBAC) and attribute-based access control (ABAC).

## Role-based Access Control

Role-based access control (RBAC) allows you to manage data access by assigning permissions to users based on their roles.

Use RBAC to grant access to specific data objects, such as data lake objects (DLOs), data model objects (DMOs), and calculated insight objects (CIOs), within a data space through permission sets. RBAC is assigned to individual objects.

## Attribute-based Access Control

Attribute-based access control (ABAC) is a data access control model that grants or denies access to data based on a combination of attributes. These attributes can belong to the user, the data, or the environment.

- User attributes: custom permissions
- Data attributes: tags, sensitivity level, owner, classification

In ABAC, policies use logical conditions that evaluate attributes at runtime. To maintain performance, ABAC policy authoring includes built-in limits based on resource usage. Each policy’s usage depends on the number of rules and the complexity of its conditions. More complex policies use more resources during data access. Data 360 checks this usage against a maximum condition element threshold when you create, update, or delete a policy. Most users won’t reach this limit, but it helps prevent complex policies from affecting performance.

## Tags and Classifications

In ABAC, you can add tags and classifications as decision-making attributes to determine if access is allowed. For example, if an object or a field is tagged as "Confidential" or classified as "PII" (Personally Identifiable Information), you can write access policies that reference these tags. Here’s a sample policy.

“Grant access to users in the Compliance team if the data is classified as Confidential.” Or, “Deny access to any data tagged as PII for users outside the Support team.”

Using tags and classifications this way enables dynamic, context-aware controls that adapt to both the sensitivity of the data and the attributes of the user. It simplifies policy management and ensures consistent enforcement across your data ecosystem.

- **[Create a Role-Based Access Control Policy in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_rbac_access_control_policy.htm&release=264.0.0&type=5)**  
    Manage object permissions for users asigned to a data space.
- **[Create an Allow All Policy in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_allow_all_policy.htm&release=264.0.0&type=5)**  
    To maintain broad user access without enforcing restrictions, create an Allow All policy in Data 360. This policy grants access to objects within the data spaces assigned to users through permission sets.
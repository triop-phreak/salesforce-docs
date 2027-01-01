---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ffc2d5dbcccdbafb8ff8cf74c58611916758b888b982d7c7d8eeffc5c32cd100
title: Policy-Based Governance in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_policy_based_governance_dg.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_policy_based_governance_dg.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b2054208bbc0ab1b16acd157ea21c8c064eb824f653ea956345f6ce4c775384
description: Data governance policies are rules and guidelines that define how data is accessed, used, protected, and managed. These policies help align data handling with security requirements, compliance standards, and business objectives.
products:
  - Data 360
release: "264"
---
# Policy-Based Governance in Data 360

Data governance policies are rules and guidelines that define how data is accessed, used, protected, and managed. These policies help align data handling with security requirements, compliance standards, and business objectives.

Data 360 enables you to simplify policy-based governance and scale it across your data environment with tags and metadata.

- **Apply tags:** Apply tags to data objects and fields to classify them based on sensitivity, business purpose, or compliance needs. Tags enable scaling the data governance policies as multiple objects are protected based on a single metadata attribute.
- **Assign custom permissions:** Assign custom permissions to apply the policy to the appropriate users.
- **Define a policy criteria:** Create data access or masking policies using tags and classifications and assign them to users based on custom permissions. For example, define a policy that grants access to all data tagged as “Non-Sensitive” or masks all fields tagged as “PII.”

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note After creating or modifying a policy, allow 2 to 3 minutes for it to take effect. During this time, the policy’s access controls aren’t active.

## Key Components

Policy-based governance in Data 360 comprises several core components that work together to determine how data access is controlled.

- **Metadata:** Describes the structure of the data, such as object names, field types, and tags that classify and govern the data.
- **Resource:** Refers to the actual data object or field being governed. For example, a customer table or an email field.
- **Subject:** Identifies the user or group the policy applies to. This is defined through custom permissions or user attributes.
- **Policy Definition:** Contains the rule that determines who can access what data, and under what conditions.
- **Policy Enforcement:** The execution layer that applies the policy at runtime, ensuring users only access the data they’re authorized to view and modify.

## Access

Access policies determine if a user can view or interact with specific data. These policies typically allow or deny actions.

An allow policy explicitly allows access to data when certain conditions are met. For example, “Allow access to Sales records where the user’s region matches the record’s region.” Allow policies are commonly used to define who can access data.

A deny policy explicitly blocks access to data, even if other policies ‌allow it. For instance, “Deny access to records marked as Confidential if the user isn’t in the Compliance team.” Deny policies take precedence over Allow policies and are useful for enforcing stricter controls or exceptions.

- **[Policy Types in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_types_in_dg.htm&release=264.0.0&type=5)**  
    Data 360 offers two policy categories in data governance: role-based access control (RBAC) and attribute-based access control (ABAC).
- **[Object, Field, and Record Level Security](https://help.salesforce.com/s/articleView?id=data.c360_a_data_access_policies.htm&release=264.0.0&type=5)**  
    Data governance policies in Data 360 control access to data at different levels such as object, field, and row, based on user roles, attributes, or relationships.
- **[Dynamic Data Masking Policies in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_dynamic_data_masking_policies.htm&release=264.0.0&type=5)**  
    Dynamic data masking conceals sensitive data without altering its usability, accuracy, or relationships. It applies to all Data 360 objects and fields, regardless of the access method.
- **[Policy Enforcement in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_enforcement_in_datacloud.htm&release=264.0.0&type=5)**  
    Policies are enforced across different feature areas in Data 360 depending on whether the user is creating or consuming data. Policy enforcement doesn't take effect immediately in dashboards.
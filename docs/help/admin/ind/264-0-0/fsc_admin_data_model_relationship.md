---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de432cdfdfb19c5d1bcf72d0de7e6e196cdf4c373c1043c1ed377d54404a262c
title: What Is a Relationship in Financial Services Cloud?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_model_relationship.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_relationship.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff24750ee30b4f5c50d12c8d83f6da54fbc882d3360aa4feaaa3b3026b5e5071
description: In addition to recording complex, multi-party relationships using groups, Financial Services Cloud also models one-to-one relationships between people and businesses. These relationships help you understand spheres of influence and spans of control.
products:
  - Financial Services
release: "264"
---
# What Is a Relationship in Financial Services Cloud?

In addition to recording complex, multi-party relationships using groups, Financial Services Cloud also models one-to-one relationships between people and businesses. These relationships help you understand spheres of influence and spans of control.

## How Is a Relationship Modeled?

You can model relationships in various ways.

   
| Object | Standard or Custom | Represents | Record Types |
| --- | --- | --- | --- |
| Account-Account Relationship | Custom | The relationship between businesses, institutions, and groups. |   |
| Account Contact Relationship | Standard | The relationship between a person and a business or other account. |   |
| Contact-Contact Relationship | Custom | The relationship between two people. |   |
| Reciprocal Role | Custom | The nature of the relationship between a person and another person, business, or other account. For example, Proprietor and Owned Business. Used on the Account-Account Relationship and Contact-Contact Relationship objects. |   |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Account Contact Relationship is also used to hold details about the members of a group.

#### See Also

- [Configure Reciprocal Roles (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_reciprocal_roles.htm&release=264.0.0&type=5 "Within a relationship, a reciprocal role describes the role of one entity relative to another entity. For example, Client and Power of Attorney, or Proprietor and Business. We’ve provided a set of commonly used reciprocal role records. You can edit them to specify more granular roles for extended families, specific types of attorneys, or various professional affiliations.")
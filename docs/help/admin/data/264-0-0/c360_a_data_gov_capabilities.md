---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 865f223df65f82889225692bd447510c05cec2a7dd321c442f24b9b7e7e95828
title: Data Governance in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_gov_capabilities.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e84b9d1de915e83022d6cb21754d14e88e0be2fe1bd382ab2143ee5c044c1a40
description: Data governance provides a robust framework for securing and managing data through the combined use of tags, classifications, user attributes, and policy-based governance. Enabling policies and other governance features improves control and ensures users have access to the right data at scale.
products:
  - Data 360
release: "264"
---
# Data Governance in Data 360

Data governance provides a robust framework for securing and managing data through the combined use of tags, classifications, user attributes, and policy-based governance. Enabling policies and other governance features improves control and ensures users have access to the right data at scale.

## About Data 360 Governance

Data governance is a set of rules for keeping your data safe and organized. It uses a combination of tools to make sure the right people can access the right data.

Data tagging is the process of attaching labels or metadata to data to identify and organize so it can be easily searched, filtered, and governed. Tags categorize data based on sensitivity or business relevance, and these tags form the basis for enforcing policies.

Data classification groups tags into categories based on its value, sensitivity, or regulatory requirements. For example, data ‌can be classified as public, internal, confidential, or restricted.

Object-level security (OLS) and field-level security (FLS) policies in Data 360 are driven by tags and classifications, enabling scalable governance across a large number of objects and fields.

Data governance is scalable and automatic. When you ingest new data into Data 360, you just need to give it the correct tag. The existing rules automatically apply to it without any extra work. This makes managing data security more efficient, especially when dealing with large amounts of information.

- **[Get Started with Data Governance](https://help.salesforce.com/s/articleView?id=data.c360_a_getting_started_data_gov.htm&release=264.0.0&type=5)**  
    Before using Data Governance features, it's important to review the prerequisites and the steps required to enable governance across your organization’s data.
- **[Policy-Based Governance in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_based_governance_dg.htm&release=264.0.0&type=5)**  
    Data governance policies are rules and guidelines that define how data is accessed, used, protected, and managed. These policies help align data handling with security requirements, compliance standards, and business objectives.
- **[Data Tagging and Classification in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_using_tagging_and_classification_dg.htm&release=264.0.0&type=5)**  
    Data tagging is the process of attaching labels or metadata to data assets such as objects, fields, or records to describe their content, sensitivity, or purpose. Tags help identify and organize data so it can be easily searched, filtered, and governed.
- **[Viewing Data Relationships with Unified Lineage](https://help.salesforce.com/s/articleView?id=data.c360_a_viewing_data_lineage.htm&release=264.0.0&type=5)**  
    Unified lineage gives you a complete view of how your data objects are connected. Use it to understand data journeys, dependencies, and the downstream impact of changes such as applying tags or updating objects
- **[Controlling External User Access in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_control_external_user_access.htm&release=264.0.0&type=5)**  
    Use data governance policies to control what external users can access in your Data 360-powered apps. By defining clear, policy-based access, you make sure that unidentified external users and authenticated external users see only the data intended for them.
- **[Data 360 Governance Mergeback with DevOps Data Kits](https://help.salesforce.com/s/articleView?id=data.c360_a_mergeback_devops_datakits.htm&release=264.0.0&type=5)**  
    Use sandboxes to develop and validate your data governance strategy, and then deploy it to production through mergeback. Mergeback is the process of moving validated metadata from a sandbox org back to a linked production org or another linked sandbox org. DevOps data kits move governance metadata between environments and maintain a consistent security posture.
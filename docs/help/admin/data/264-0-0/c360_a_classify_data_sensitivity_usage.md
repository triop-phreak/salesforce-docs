---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 612cab970e2dcff16cd7cd6692127dfb78a60f2354345c51ce71214ac71175e0
title: Sensitive Data Classification in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_classify_data_sensitivity_usage.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_classify_data_sensitivity_usage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f52428905d9d14a984ed0d5c40bd5b71e3b0020d1de9b8a9e4ab521f39189776
description: Classifying data helps ensure it’s handled appropriately, securely, and in line with regulatory or internal standards. You can classify data by considering both its sensitivity (how confidential it is) and its usage (how and by whom it’s accessed or used).
products:
  - Data 360
release: "264"
---
# Sensitive Data Classification in Data 360

Classifying data helps ensure it’s handled appropriately, securely, and in line with regulatory or internal standards. You can classify data by considering both its sensitivity (how confidential it is) and its usage (how and by whom it’s accessed or used).

## Classify Data Based on Sensitivity

To classify data by sensitivity, start by figuring out how much damage can happen if the data were shared, used incorrectly, or lost. You can group data into four sensitivity levels.

- **Public:** This data poses no risk if shared openly. Examples include product brochures and published reports.
- **Internal:** Company data that can include team lists or internal rules. It isn't harmful if it’s leaked, but it isn't meant for the public to see.
- **Confidential:** This data can include customer records or internal financials. If exposed, it causes significant harm and requires stronger controls.
- **Restricted or Highly Sensitive:** This data contains personal health information, credit card numbers, or trade secrets and demands the most stringent protections due to legal or business risk.

Refer to regulatory frameworks like General Data Protection Regulation (GDPR), Health Insurance Portability and Accountability Act (HIPAA), or (Payment Card Industry Data Security Standard) PCI-DSS to define and guide your sensitivity classifications.

## Classify Data Based on Usage

To classify data by usage, review who uses the data, how often, and why. For example, data for company-wide reports is different from data used in transactional systems or for customer service. Consider if the data is actively used, archived, or can be deleted. Organizing data helps you set the right security rules, like who can access it and for how long, ensuring it's managed properly based on its purpose.

- **[Classification Tags in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_assigning_classification_tags.htm&release=264.0.0&type=5)**  
    Classifications provide additional context and meaning within a taxonomy. They allow you to categorize data based on predefined criteria such as sensitivity or intended use, making it easier to manage, protect, and use data appropriately.
- **[Create a Classification in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_classification.htm&release=264.0.0&type=5)**  
    In Data 360, define sensitivity or usage levels to categorize data and drive governance policies such as masking and access control.
- **[Edit or Delete a Classification in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_edit_classification.htm&release=264.0.0&type=5)**  
    Edit the name and description of a classification, manage its associated tags, or delete it if no longer needed. You can't delete classifications that are used in policies. This includes default classifications provided by Data 360.
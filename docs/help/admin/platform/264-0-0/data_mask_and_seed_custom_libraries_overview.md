---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62acbf9766b80998996df13ab10d93b50f53f8f7578e3aeb6b8c197b7558a6dd
title: Custom Libraries Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_mask_and_seed_custom_libraries_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_custom_libraries_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 632c2fc21614e9c9ccc0e3c896da5c085cacd7a5b8181efd812bd580b5a2ac49
description: Custom libraries are user-defined collections of values that you can use to mask text or email fields in a masking policy.
products:
  - Salesforce Platform
release: "264"
---
# Custom Libraries Overview

Custom libraries are user-defined collections of values that you can use to mask text or email fields in a masking policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Starter Suite</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask add-on license.</td></tr></tbody></table>

Custom libraries are collections of user-defined values, such as city names, email addresses, or surnames, that you can use in a masking policy to mask field data.

- Within each custom library, all its values are of the same content type, either String or Email.

When configuring masking policies, you can select an activated custom library for the masking of any object field, given that the field’s type is compatible with the selected custom library’s content type.

Compatibility:

- String type custom libraries work with Text and Long Text Area type fields
- Email type custom libraries work with Email type fields

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note You must activate custom libraries to make them available for selection in masking policies.

When configuring a masking policy, you can select a custom library in the Mask With field of each object field you want to mask. During a masking job using that policy, Data Mask and Seed selects a value from the specified custom library to mask the designated object field.

For example, to mask a custom Comments field with non-sensitive recreational activities, create a custom library named Sports and Outdoors and populate it with entries like Lacrosse, Volleyball, Field Hockey, Kayaking (ocean), Kayaking (lake), Yoga, Skiing (cross-country), Skiing (downhill), Rock Climbing, Horseback Riding, Golf (18-hole), Football, and Figure Skating. You could also create another custom library named Fake Email Addresses and populate it with invented email addresses like ppqq@shoosvassen.org, topgun1@actionmovies.com, singlemalt@geo-distillery.com, q55@ask-me-something.org, and healthtips@pubhealth.gov.uk. (These domains are fictional examples.)

When creating or updating a custom library, you can either manually add values or use Einstein to generate realistic values and automatically add them to the library. For details, see [Use Einstein to generate and add values to a custom library](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_requirements.htm&release=264.0.0&type=5 "This topic provides the requirements and limitations that govern working with Data Mask & Seed. Before working with Data Mask & Seed, review these requirements and limitations.").

- **[Custom Libraries Tab](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_custom_libraries_tab.htm&release=264.0.0&type=5)**  
    Use the Custom Libraries tab to view, create, edit, activate, and delete custom libraries for masking policies.
- **[Working with Custom Libraries](https://help.salesforce.com/s/articleView?id=platform.data_mask_and_seed_using_custom_libraries.htm&release=264.0.0&type=5)**  
    Define new custom libraries, and edit existing custom libraries.
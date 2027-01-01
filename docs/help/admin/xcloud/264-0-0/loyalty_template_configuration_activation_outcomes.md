---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acfe03d6b51e6e642080d88728999d155f245df3f120020ba474d49b5a8a177a
title: What Happens When Personalized Promotion Template Activation is Complete
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_template_configuration_activation_outcomes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_template_configuration_activation_outcomes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cab823f84d930ca72193dc888525106caa9b5237de9253ef52819d277ffef7e
description: When the Scoring Framework template configuration is complete, Scoring Framework creates the resources used to generate and store personalized promotion targets.
products:
  - Loyalty Management
release: "264"
---
# What Happens When Personalized Promotion Template Activation is Complete

When the Scoring Framework template configuration is complete, Scoring Framework creates the resources used to generate and store personalized promotion targets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management and Data Cloud</td></tr></tbody></table>

When activation completes, Salesforce creates the following resources.

- A scoring framework app instance.
- Training and scoring batch data transforms.
    
    - A training batch data transform with the same name as the template configuration is created.
    - When a template configuration is activated for the first time, a new scoring batch data transform with the same name as the template configuration is created. If a scoring batch data transform already exists, a new transform definition row is added to the existing definition.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)
        
        Important A scoring batch data transform supports up to 5 transform definitions. Ensure yours contains 4 or fewer definitions before activating a new template configuration, or activation fails.
    
    To learn how to access and manage batch data transforms, see [Batch Data Transforms](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_overview.htm&type=5&language=en_US).
- When a configuration template is activated for the first time, a target Data Model Object (DMO) is created with the same name as the template. Predicted values are written to this DMO, and outputs from subsequent template activations are also stored in the same DMO.
- The scoring batch data transform creates prediction records.
    - When no products or categories are selected, the system creates 4 records per member, one for each of the 4 periods immediately before the scoring period. Each record holds the prediction for the period that follows it. For example, to generate targets for December, the data transform creates records for August, September, October, and November. The November record stores the prediction for December.
    - When products or categories are selected, the system creates records for each combination of member and selected product or category, plus one aggregate record per member. The system also creates all of these records for 4 periods. For example, if you select 2 products, the system creates 3 records per member (one per product and one for the aggregate), multiplied across 4 periods, creating 12 records per member.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 877cfdb1908b52332a76c31f277f2025875a9bf94e7faf0e290d608034f0e3a0
title: Show or Hide Dependent Form Fields Based on User Input
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_mktg_dependent_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mktg_dependent_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 51dd853787c508da35d6145d15b7f5478c5f9eb33a9aaf9237e1722e4c335782
description: Configure dependent field rules in Form Builder to show a field only when it's relevant. For example, when a user selects the United States in a Country field, a State field appears. Instead of maintaining separate forms for every audience or region, build one form that dynamically adapts to user input. If a user changes an answer that affects the dependent field’s relevance, the information is removed so that no contradictory data reaches your Flow or Data 360. Add up to 50 visibility rules per form, nested up to two levels deep.
products:
  - Cross Cloud
release: "264"
---
# Show or Hide Dependent Form Fields Based on User Input

Configure dependent field rules in Form Builder to show a field only when it's relevant. For example, when a user selects the United States in a Country field, a State field appears. Instead of maintaining separate forms for every audience or region, build one form that dynamically adapts to user input. If a user changes an answer that affects the dependent field’s relevance, the information is removed so that no contradictory data reaches your Flow or Data 360. Add up to 50 visibility rules per form, nested up to two levels deep.

**Where:** This change applies to Salesforce Enterprise and Unlimited editions with:

- Marketing Cloud Next Growth and Advanced editions with the Salesforce Foundations add-on
- Marketing Cloud Account Engagement Growth, Plus, Advanced, or Premium editions with the Salesforce Foundations add-on
- Any Marketing Cloud Engagement+ edition with the Salesforce Foundations add-on

**How:** In Form Builder, give each field a label and a unique name. Select the field you want to show or hide, and in the rules tab, under Visibility Rules, select New Rule. Choose how you want conditions evaluated, pick a controlling field, operator, and a value.

#### See Also

- [_Salesforce Help:_ Set Up Dependent Fields on a Form](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_create_dependent_fields.htm&type=5&language=en_US)
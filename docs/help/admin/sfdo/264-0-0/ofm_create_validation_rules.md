---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 710210dce790b8502b7f3593e810e59b882d64ada0229cde63a4f5ad9111fdf1
title: Create Validation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_create_validation_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_create_validation_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 60b104dfee3e2cae2d590c3bdecb28a46743d77951db88bfa3f11157e1604598
description: Validation rules verify that data entered by a user meets the criteria you specify before the record can be saved. It can also prevent users from editing records that meet certain criteria, such as when a Disbursement is considered Paid.
products:
  - Nonprofit
release: "264"
---
# Create Validation Rules

Validation rules verify that data entered by a user meets the criteria you specify before the record can be saved. It can also prevent users from editing records that meet certain criteria, such as when a Disbursement is considered Paid.

![Example of a validation rule.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/outbound_funds_module/images/ofm_validation_rule.png)

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/resources-product/images/setup.png), then click **Setup**.
2. Click **Object Manager**.
3. Select the object name to create a validation rule for. For example, **Disbursement**.
4. Click **Validation Rules**.
5. Click **New**.
6. Enter a Rule Name.
7. Select **Active** to activate the rule.
8. Enter a Description.
9. Enter an Error Condition Formula that will trigger an error message if the formula is true. For example, ISPICKVAL(PRIORVALUE(outfunds\_\_Status\_\_c,“Paid”) displays an error if a disbursement is Paid and a user tries to edit the record.
10. Click **Check Syntax**.
11. Enter an Error Message.
12. Select the Error Location.
13. Click **Save**.
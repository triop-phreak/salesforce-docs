---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a10016aa1e375ff4779e79d301eb9971efe305242f45032778cc3b71750fa2ca
title: Set Attribute Required Field Validation for Claim Product Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_support_attribute_required_field_validation_for_claim_product_models.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_support_attribute_required_field_validation_for_claim_product_models.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57908113f2a799d37cb8d9d58ed8f08604b2929d0a121660eb0fc8ab36bb3118
description: You can now set the Required field indicator on attributes for Claim Involved Injury and Claim Damaged Property record types. This configuration on the claim product model enforces at runtime when claim item records are displayed on the participant card claim item page.
products:
  - Insurance
release: "264"
---
# Set Attribute Required Field Validation for Claim Product Models

You can now set the **Required** field indicator on attributes for Claim Involved Injury and Claim Damaged Property record types. This configuration on the claim product model enforces at runtime when claim item records are displayed on the participant card claim item page.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**Why**: With this enhancement, users can identify the required fields on the participant card while adding or updating the attributes for claim-involved injury or damaged property record types. Furthermore, if users attempt to save a record without populating a required field, an error message is displayed which helps users complete the missing information. ​

**How**: Select **Required** when you configure the attribute for the claim product models.

![The Claim Participant Attributes edit panel with the Required option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insurance_rn_requiredfieldvalidation.png)
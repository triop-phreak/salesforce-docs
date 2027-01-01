---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4059ba7e3d969dddd8c7db17d866f647623576d6372097559ade0a9a0e853494
title: Price Protection Claim Calculation using Business Rules Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm-pp-bre-expressionset.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm-pp-bre-expressionset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d94b7d6d8a1c7c55772a5ed9e663d6d84baf5c6f66b9e2ba00fd3a63fbd88b5
description: Create a scalable process to calculate Price Protection claim amount per line item using Business Rules Engine. Business Rules Engine is a suite of features that helps you automate complex decision-making.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Price Protection Claim Calculation using Business Rules Engine

Create a scalable process to calculate Price Protection claim amount per line item using Business Rules Engine. Business Rules Engine is a suite of features that helps you automate complex decision-making.

Price Protection has a preconfigured expression set template called Calculate Price Protection Claim. This expression set template is a read-only file that contains rules to process Price Protection claims. You can save and use the preconfigured expression set template as is, or customize it to suit your process requirements. You can invoke expression sets from Flow and OmniStudio. Also, you can use Decision Explainer with Business Rules Engine to show your users explanations for the results of steps in an expression set.

![A diagram of an expression set](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-channel_revenue_mgmt-264-0-0-production-enus/e1aae3a3-d5b8-4769-83ab-f86a6670b993/channel_revenue_mgmt/images/pp-expset.png)

Here are the high-level steps in the expression template:

- Reset Calculated Amount: Resets the calculated claim amount before processing further rules.
- Eligibility & Processing Status Check: Determines whether the claim meets eligibility criteria and assigns the appropriate processing status and message.
- Remaining Quantity Validation: Ensures that the claim has an available quantity for processing and updates the status and message accordingly.
- Sale Price per Unit Validation: Checks if the sale price per unit meets predefined conditions and updates the processing status and message.
- New Sale Price per Unit Check: Validates the revised sale price per unit and assigns the appropriate processing status and message.
- Claim Processing Status Check: Verifies if the claim is eligible for further processing and calculates the claim amount if valid.
- Claim Type Validation: Identifies, classifies, and assigns the appropriate type to the claim.
- Claim Generation Eligibility Check: Determines whether the claim satisfies the criteria to be generated and executes necessary calculations.
- Claim Attribute Assignment: Assigns product, account, location, pricing details, remaining quantity, price change effective date, and usage type to the claim.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9432cba7c6f5797f48da2896b432668dd68af3761703f39e70f1e8e105b3c976
title: New Connect REST APIs in Insurance Design Advisor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_design_advisor_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_design_advisor_connect_api_resources.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9301522389773d514a114323d5b6d50531326d955ebce3d7ecef54cebe20b0f2
description: Validate insurance product configuration at design time. Check product models, attributes, pricing setup, product discovery, CML models, API request bodies, and user permissions, look up error codes, and generate a sample rating input. These APIs validate setup data and don't update product details.
products:
  - Cross Cloud
release: "264"
---
# New Connect REST APIs in Insurance Design Advisor

Validate insurance product configuration at design time. Check product models, attributes, pricing setup, product discovery, CML models, API request bodies, and user permissions, look up error codes, and generate a sample rating input. These APIs validate setup data and don't update product details.

Validate an Insurance Quote or Insurance Product Rating request

Make a POST request to the new `/connect/insurance/design-advisor/api-request-validation` resource.

New request body: Insurance Request Validation Input

New response body: Insurance Request Validation Response

Validate attribute definitions

Make a POST request to the new `/connect/insurance/design-advisor/attribute-validation` resource.

New request body: Insurance Attribute Validation Input

New response body: Insurance Attribute Validation Response

Validate a CML model

Make a POST request to the new `/connect/insurance/design-advisor/cml-model-validation` resource.

New request body: Insurance CML Model Validation Input

New response body: Insurance CML Model Validation Response

Look up an insurance error code

Make a POST request to the new `/connect/insurance/design-advisor/error-code-lookup` resource.

New request body: Insurance Lookup Error Code Input

New response body: Insurance Lookup Error Code Response

Generate a sample rating input

Make a POST request to the new `/connect/insurance/design-advisor/get-rating-input` resource.

New request body: Insurance Get Rating Input Input

New response body: Insurance Get Rating Input Response

Validate pricing setup

Make a POST request to the new `/connect/insurance/design-advisor/pricing-setup-validation` resource.

New request body: Insurance Pricing Setup Validation Input

New response body: Insurance Pricing Setup Validation Response

Validate product discovery setup

Make a POST request to the new `/connect/insurance/design-advisor/product-discovery-validation` resource.

New request body: Insurance Product Discovery Validation Input

New response body: Insurance Product Discovery Validation Response

Validate a product model

Make a POST request to the new `/connect/insurance/design-advisor/product-model-validation` resource.

New request body: Insurance Product Model Validation Input

New response body: Insurance Product Model Validation Response

Validate user permissions

Make a POST request to the new `/connect/insurance/design-advisor/user-permissions-validation` resource.

New request body: Insurance Validate User Permissions Input

New response body: Insurance Validate User Permissions Response
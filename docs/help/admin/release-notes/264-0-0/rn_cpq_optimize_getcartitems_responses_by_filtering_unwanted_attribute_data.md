---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75d75e82667b0aed72cf713dec6b0abdbe962a655af963d242ba244f6e6749c5
title: Optimize GetCartItems Responses by Filtering Unwanted Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cpq_optimize_getcartitems_responses_by_filtering_unwanted_attribute_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_optimize_getcartitems_responses_by_filtering_unwanted_attribute_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09bc93fa37895342cb2128f12860d33fc1aee76255586d10de3cc1889d29f4c3
description: Get faster, lighter GetCartItems API responses by excluding unwanted attributes and attribute categories from your cart data without affecting pricing, validation, or eligibility. For even greater control, use the Skinnify approach to return only the attribute-specific metadata that your application needs with no recompile or data setup required. The GCITrimFieldsToInclude field set on QuoteLineItem and OrderItem controls which product and pricing fields appear at the root of each line item. The pciFields URL parameter controls whether product child item fields are included at root level.
products:
  - Cross Cloud
release: "264"
---
# Optimize GetCartItems Responses by Filtering Unwanted Attributes

Get faster, lighter GetCartItems API responses by excluding unwanted attributes and attribute categories from your cart data without affecting pricing, validation, or eligibility. For even greater control, use the Skinnify approach to return only the attribute-specific metadata that your application needs with no recompile or data setup required. The GCITrimFieldsToInclude field set on QuoteLineItem and OrderItem controls which product and pricing fields appear at the root of each line item. The pciFields URL parameter controls whether product child item fields are included at root level.

**Where:** This change applies to Classic and Lightning Experience in all editions with the Communications, Media, and Energy & Utilities managed package.

**Who:** This feature is available to the users with the Industries CPQ license and the necessary permissions to configure and use Standard Cart APIs.
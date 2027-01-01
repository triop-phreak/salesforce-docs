---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7790aaf02e65a0c0944c5008f7d87550cc88fc11d2fd2ed82e3af3f1aa0b443e
title: New and Changed Objects in Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_insurance_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_new_changed_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5537cc1cc90a6dffa7e86dcbbe7686a829240d38bb20256002aa48cf80bc414f
description: Do more with the new and updated Insurance objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects in Insurance

Do more with the new and updated Insurance objects.

## Billing

Store billing configuration details used to manage insurance policy billing processes

Use the new InsBillingConfiguration object.

## Policy Administration

Capture the parent coverage associated with a policy coverage

Use the new ParentCoverageId field on the existing InsurancePolicyCoverage object to support multi-level parent-child coverage structures.

## Taxes and Fees

Specify the root product associated with a product surcharge

Use the new Product field on the existing ProductSurcharge object.

Capture the pricing procedure variable for a product surcharge

Use the new PricingProdcedureVariable field on the existing ProductSurcharge object.

Indicate the order in which product surcharges are applied in price calculation

Use the new SequenceNumber field on the existing ProductSurcharge object.

Store the total fee amount for a policy prorated based on effective dates in a quote

Use the new ProratedFeeAmount field on the existing Quote object.

Store the total fee amount for a policy over the policy period in a quote

Use the new StandardFeeAmount field on the existing Quote object.

Store the total fee amount for a quote line item prorated based on effective dates

Use the new ProratedFeeAmount field on the existing QuoteLineItem object.

Store the total fee amount for a quote line item over the policy period

Use the new StandardFeeAmount field on the existing QuoteLineItem object.

Capture a prorated fee amount in the price adjustment for a quote line item

Use the new ProratedAmount field on the existing QuoteLinePriceAdjustment object.

## Underwriting Rules

Specify the rule engine to run the rules in an underwriting rule group

Use the new RuleEngineType field on the existing UnderwritingRuleGroup object.

Specify the status of an underwriting rule group

Use the new Status field on the existing UnderwritingRuleGroup object.

Get the unique identifier for an underwriting rule to reference it in the constraint model

Use the new RuleKey field on the existing UnderwritingRule object.
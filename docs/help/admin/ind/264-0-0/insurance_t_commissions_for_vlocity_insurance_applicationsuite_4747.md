---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1b0fb7da8393a2bcdb4cda0474553e9faa203ba9fdf423b803a0b02962e09911
title: Commissions for Vlocity Insurance Application Suite
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_commissions_for_vlocity_insurance_applicationsuite_4747.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_commissions_for_vlocity_insurance_applicationsuite_4747.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b8cff5a2d555c8519bb90524885c5409e7bc1e3d0953df88a729784ef5174bf
description: You can now track commissions for agents and insurance products, and gain insight into commissions associated with each stage of the customer journey.
products:
  - Insurance
release: "264"
---
# Commissions for Vlocity Insurance Application Suite

You can now track commissions for agents and insurance products, and gain insight into commissions associated with each stage of the customer journey.

**Where:** This feature is available in the Insurance Application Suite under Property and Casualty Application.

**Why:** To calculate commissions, you use a calculation procedure. The calculation procedure:

1. Performs a matrix lookup to check the rate.
2. Calculates the base commission using the premium and rate.
3. Performs a matrix lookup of the Producer Premium to determine the commission rate.
4. Calculates the override commission using the base commission and commission rate.
5. Calculates the final commission using the base commission and override commission.

Commission schedule assignments give you control over who gets commissions, how much, and for what.
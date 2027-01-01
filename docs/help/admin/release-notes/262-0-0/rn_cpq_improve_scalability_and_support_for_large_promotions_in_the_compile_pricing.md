---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d46e1040d59df8c1932f009433f782a981f811ca806889bb88efe17e52bbe897
title: Improve Scalability and Support for Large Promotions in the Compile Pricing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cpq_improve_scalability_and_support_for_large_promotions_in_the_compile_pricing.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_improve_scalability_and_support_for_large_promotions_in_the_compile_pricing.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2cc5729acc81655edd80641b0135f5910db43599daed588680be03468f91720d
description: Optimize heap consumption while you compile pricing for promotions containing large bundles and complex configurations. A new cached API response record facilitates a more efficient product data query by representing the compiled offer product hierarchy. Sales reps can now work more effectively with promotion products containing up to 15 line items, ensuring high performance even during intricate configuration tasks.
products:
  - Cross Cloud
release: "262"
---
# Improve Scalability and Support for Large Promotions in the Compile Pricing

Optimize heap consumption while you compile pricing for promotions containing large bundles and complex configurations. A new cached API response record facilitates a more efficient product data query by representing the compiled offer product hierarchy. Sales reps can now work more effectively with promotion products containing up to 15 line items, ensuring high performance even during intricate configuration tasks.

**Where:** This change applies to Salesforce Classic and Lightning Experience in all editions with the Communications, Media, and Energy & Utilities (CME) managed package.

**Who:** This feature is available to users with the Industries CPQ license and the necessary permissions to configure and use Standard CPQ or DC.

**Why:** By introducing a cached API response record with a skinny list of product IDs, this update optimizes heap consumption during price compilation. These efficiencies keep Standard and DC jobs within governor limits to provide stable API performance even for complex, attribute-heavy bundles.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7fc4c0d93b7cf32961dad1c1bbed33b3d099095e81570504585ecb69b869def
title: Build a Managed Package Recommendation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/custom_ai_recommendation_builder_managed_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_builder_managed_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3212fbe13b5a7904ad4b09fb729db11a9bda3bca73749563e332d27fb33721c9
description: A managed package lets independent service vendors (ISVs) and partners easily port custom recommendations across multiple orgs. It also enables faster deployment to customers.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Build a Managed Package Recommendation

A managed package lets independent service vendors (ISVs) and partners easily port custom recommendations across multiple orgs. It also enables faster deployment to customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Building a managed package is only available in <strong>Developer</strong> Edition. Einstein Recommendation Builder is available in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

You build recommendations using Einstein Recommendation Builder in a Developer Edition org. You then use Package Manager in the same org to create a managed package and add the recommendations to it. To use a managed package recommendation, you install the package in any org where Einstein Recommendation Builder is enabled. Build it, review its scorecard, and then deploy it when you’re ready.

- **[Create a Managed Package with Recommendations](https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_builder_build_managed_packages.htm&release=264.0.0&type=5)**  
    After you build custom recommendations using Einstein Recommendation Builder, you can add one or more of them to a managed package to make them reusable in other orgs.
- **[Install and Use a Managed Package Recommendation](https://help.salesforce.com/s/articleView?id=sales.custom_ai_recommendation_builder_install_managed_package_recommendation.htm&release=264.0.0&type=5)**  
    Build your own custom recommendations with Einstein Recommendation Builder. Or, use it to run recommendations that are part of a managed package.
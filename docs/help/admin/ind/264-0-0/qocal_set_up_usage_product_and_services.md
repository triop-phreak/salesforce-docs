---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61d7def16c195da3d8fc858e7d5b4e9594392e662a2f65aa4e574ef01f0200a5
title: Set Up Usage-Based Product and Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_set_up_usage_product_and_services.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_set_up_usage_product_and_services.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc99301bfd9f23d5df74b81d11d009a1d4550ab94facc388f11075666c98b0af
description: The first step to sell usage-based products is to set up the product structure, its resources, and setting up the grants provided with the sellable product.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Usage-Based Product and Services

The first step to sell usage-based products is to set up the product structure, its resources, and setting up the grants provided with the sellable product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license or the Revenue Cloud Billing license</a></td></tr></tbody></table>

## Define Usage Resources and Units of Measure

Use the Usage Resource object to define services that are provided as grants, units of measure to measure these services, and unit of measure classes to group the units of measure.

## Configure Sellable Product and Mapping

To provide the usage-based services, you must associate it with a sellable product. Create a sellable product by selecting a usage model type in the product record. To create a mapping between a sellable product and the related services, create a product usage resource record.

## Setup Commits, Grants, and Entitlements

If your sellable product provides an initial quantity of associated services—grants, configure Product Usage Grants. A product usage grant record includes details, such as the number of grants provided with the sellable product, validity of the granted quantity, a set of policies that defines the behavior of the grants, and the order in which the service units will be debited. Similarly, if you're working with a commitment-based usage product, select the Commit type while configuring the product usage grant record.

## Configure Policies

The usage resources, grants, and entitlements are governed by various policies.

- **Usage Aggregation Policy**—defines how Usage Management aggregates the consumption data.
- **Usage Overage Policy**—defines whether overconsumed resource units are charged.
- **Rating Frequency Policy**—defines the frequency at which rating is triggered for the ratable summary records.
- **Renewal and Rollover Policies**—determines when the grant resets and whether the unused units carry over to the next period, respectively.
- **Product Usage Resource Policy**—associates all policies applicable to the usage resource.
- **Usage Commitment Policy**—defines the set of rules that determines the rate applicable for overage computation after the commitment is fulfilled. You can either select the discounted commit rate or use the rate applicable for the bounded target.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

Define a usage-based product—a mobile plan; create and associate usage resources—call minutes and data; to measure these services, create units of measure—Minutes and GB and group them into units of measure classes—Time and Data. To ensure all services consumed in the accumulation period are aggregated, define the usage aggregation policy with the Sum accumulation method.

#### See Also

- [Enable Usage Management](https://help.salesforce.com/s/articleView?id=ind.um_enable_usage_management.htm&type=5&language=en_US)
- [Usage Management Setup](https://help.salesforce.com/s/articleView?id=ind.um_usage_management_setup.htm&type=5&language=en_US)
- [Validate Your Setup](https://help.salesforce.com/s/articleView?id=ind.um_validate_your_setup.htm&type=5&language=en_US)
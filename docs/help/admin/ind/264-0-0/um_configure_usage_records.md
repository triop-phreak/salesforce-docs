---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c610b4f233a034055564b7e94eada8e8ebde344abaaa3ab4358e345e0c502cb3
title: Configure Usage Management Records Manually
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_configure_usage_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_configure_usage_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f06362fb7ffbad3ea84e51e6e0d54abd0b3f5ab2b3853fbe5b1cab1896cb3d3
description: Use manual configuration when your setup requires direct control over individual records or involves product types that the guided workflow doesn't support.
products:
  - Revenue Cloud
release: "264"
---
# Configure Usage Management Records Manually

Use manual configuration when your setup requires direct control over individual records or involves product types that the guided workflow doesn't support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a> or <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license and the Revenue Cloud Billing license</a></td></tr></tbody></table>

To successfully set up your usage management system, you must configure your usage records in a specific sequence. Follow the configuration tasks in order because each record depends on the records created before it.

1. **[Create a Unit of Measure Class](https://help.salesforce.com/s/articleView?id=ind.um_create_unit_of_measure_class.htm&release=264.0.0&type=5)**  
    Unit of measure class defines the groupings of units of measure (UOM). For example, the Currency unit of measure class groups various currencies, such as euros, dollars, and rupees.
2. **[Create Units of Measure](https://help.salesforce.com/s/articleView?id=ind.um_create_units_of_measure.htm&release=264.0.0&type=5)**  
    A unit of measure quantifies the consumption of a usage resource. You can define units of measure to support a wide range of usage resources. For example, a unit of measure can be time-based, volume-based, transaction-based, or count-based.
3. **[Create Usage-Based Products](https://help.salesforce.com/s/articleView?id=ind.create_products_for_usage_based_consumption.htm&release=264.0.0&type=5)**  
    Evaluate and select the appropriate usage model type for creating a sellable product.
4. **[Create a Usage Resource](https://help.salesforce.com/s/articleView?id=ind.um_create_usage_resource.htm&release=264.0.0&type=5)**  
    Usage resource is an entitlement or service that you grant your customers along with a product that you sell. Before you define rates and rate adjustments for usage resources, create usage resources for your products.
5. **[Create a Product Usage Resource](https://help.salesforce.com/s/articleView?id=ind.um_create_a_product_usage_resource.htm&release=264.0.0&type=5)**  
    Associate existing usage resources with products, with a limit of one token resource per product.
6. **[Create a Product Usage Grant](https://help.salesforce.com/s/articleView?id=ind.um_define_a_product_usage_grant.htm&release=264.0.0&type=5)**  
    Define the details of a grant associated with a resource, product, or service, such as the granted quantity, renewal and rollover policy, and the grant's validity period.
7. **[Create Usage Aggregation Policy](https://help.salesforce.com/s/articleView?id=ind.um_create_usage_aggregation_policy.htm&release=264.0.0&type=5)**  
    Define the method used to aggregate consumption of a usage resource over a period.
8. **[Create Rating Frequency Policy](https://help.salesforce.com/s/articleView?id=ind.um_create_rating_frequency_policy.htm&release=264.0.0&type=5)**  
    The rating frequency policy defines how often the rating for a sellable product and a usage resource is computed.
9. **[Create a Usage Overage Policy](https://help.salesforce.com/s/articleView?id=ind.um_create_usage_overage_policy.htm&release=264.0.0&type=5)**  
    Define the set of rules that determine how units consumed beyond the granted limit are managed for a usage resource.
10. **[Create Usage Grant Refresh Policy](https://help.salesforce.com/s/articleView?id=ind.um_create_usage_grant_refresh_policy.htm&release=264.0.0&type=5)**  
    Define whether the grants provided with the usage resource can be refreshed and the frequency of the grant refresh.
11. **[Create Usage Grant Rollover Policy](https://help.salesforce.com/s/articleView?id=ind.um_create_usage_grant_rollover_policy.htm&release=264.0.0&type=5)**  
    Each grant provided with the product has a validity period. Usage grant rollover policies define whether the usage resource’s grants expire or can be rolled over after the initial validity period is completed.
12. **[Create Usage Product Grant Binding Policy](https://help.salesforce.com/s/articleView?id=ind.um_create_a_usage_product_grant_binding_policy.htm&release=264.0.0&type=5)**  
    Define the association between a usage resource’s grant with a sellable product.
13. **[Create a Usage Resource Policy](https://help.salesforce.com/s/articleView?id=ind.um_create_usage_resource_policy.htm&release=264.0.0&type=5)**  
    Define the policies applicable to a usage resource, regardless of whether it's associated with a sellable product.
14. **[Create a Product Usage Resource Policy](https://help.salesforce.com/s/articleView?id=ind.um_create_product_usage_resource_policy.htm&release=264.0.0&type=5)**  
    Define the policies that apply when a usage resource is associated with a sellable product. After the product is sold, these rules automatically apply to the resource. The policies you select here override the policies defined in the individual usage resource policy record.
15. **[Create a Usage Commitment Policy](https://help.salesforce.com/s/articleView?id=ind.um_create_usage_commitment_policy.htm&release=264.0.0&type=5)**  
    Define the set of rules that determine how commitments are applied to a usage resource.
16. **[Create a Usage Commitment Asset Related Object](https://help.salesforce.com/s/articleView?id=ind.um_create_a_usage_commitment_asset_related_object.htm&release=264.0.0&type=5)**  
    Apply discounted rates and additional grants available for the commitment product to the resources consumed by an anchor product. To provide these benefits, link the commitment product to the anchor product.
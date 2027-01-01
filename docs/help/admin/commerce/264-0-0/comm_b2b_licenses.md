---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2134b3769ab9d5f3d51380f8dc301e5b562d46082e8604386a34031b509f7ddf
title: B2B Licenses and Allocations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_b2b_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_b2b_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af1b0ebfa2fcaba20d47dd47cef8471093365115bbed78a250d4572872a3fcfa
description: B2B Commerce licenses are based on either your anticipated gross merchandise volume (GMV) or the number of orders placed to your store (per purchased order, or PPO). Each license includes allocations for orders, stores, storage, and other resources. You can purchase as many licenses as you need, but you can’t mix license types. For example, you can’t combine a Standalone and a Standalone Plus license, or a GMV and a PPO license.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# B2B Licenses and Allocations

B2B Commerce licenses are based on either your anticipated gross merchandise volume (GMV) or the number of orders placed to your store (per purchased order, or PPO). Each license includes allocations for orders, stores, storage, and other resources. You can purchase as many licenses as you need, but you can’t mix license types. For example, you can’t combine a Standalone and a Standalone Plus license, or a GMV and a PPO license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

This table lists the licenses for B2B Commerce. Some limits shown in the table are per license. For example, one B2B Commerce Standalone - PPO license includes 1,000 store orders. If you buy six B2B Commerce Standalone - PPO licenses, you get 6,000 store orders. However, the number of stores and number of permission sets for internal users is per purchase. No matter how many B2B Commerce Standalone - PPO licenses you buy, you get 2 stores and 1,000 permission sets for internal users.

GMV that must be converted to your contract currency converts by using the average exchange rate in effect on the day the order processes.

What's Included in Each License      
| License | B2B Commerce Standalone - ppo | B2b commerce standalone plus - ppo | B2b commerce standalone - Gmv | B2b commerce standalone plus - gmv | Additional Store |
| --- | --- | --- | --- | --- | --- |
| Number of Store Orders | 1,000 per license | 1,000 per license | NA | NA | NA |
| GMV Amount | NA | NA | 1,000 per license | 1,000 per license | NA |
| Number of Stores | 2 | 10 | 2 | 10 | 1 |
| Permission Sets for Internal Users | 1,000 | 1,000 | 1,000 | 1,000 | NA |
| Extra Platform Cache Space per Org | 20 MB | 80 MB | 20 MB | 80 MB | NA |
| Extra Data Storage per Org | NA | 10 GB | NA | 500 MB | NA |
| Extra File Storage per Org | NA | 50 GB | NA | 20 GB | NA |
| Extra API Calls per Day, per Org | NA | 2,000 | NA | 20 | NA |
| Number of Unmanaged Order Summaries | 1,000 per license, store orders only | 4,000 per license, can include store orders and multichannel orders | 10 per license, store orders only | 40 per license, can include store orders and multichannel orders | NA |
| Order Management | Order Management Lite with 20 Omnichannel Inventory Locations | Order Management Lite with 20 Omnichannel Inventory Locations | Order Management Lite with 20 Omnichannel Inventory Locations | Order Management Lite with 20 Omnichannel Inventory Locations | NA |

## Definitions That Affect Licenses

Order

A record of the activated Order Summary object that’s created, modified, and processed in B2B Commerce before it enters your order fulfillment system. Any order created from the store user interface, B2B Commerce APIs, or other related services must use this object.

Multichannel Order

An order record that originates from a system outside of B2B Commerce and is imported into an Order Summary object. For example, a multichannel order can originate from an electronic data interchange (EDI) system and can be uploaded by using Data Loader. For B2B Commerce standalone licenses, multichannel orders count toward either the PPO or GMV entitlement, depending on your license type. For B2B Commerce Classic stores (formerly Cloud Craze), multichannel orders count toward the PPO entitlement.

Active Store

A store in a production org created with B2B Commerce.

Platform Cache

A memory layer in Salesforce that helps improve performance when your org queries certain org and session data. Your org includes some platform cache space, and a B2B Commerce license provides extra space. You can allocate the extra space for caching certain types of storefront data.

B2B External User

A buyer who logs in to an account on your store and browses and purchases products. An external user can’t be personnel from your company.

## Licenses for Internal Users

Assign internal users a Salesforce standard license (including Sales Cloud and Service Cloud standard user licenses) or an Identity license. Pair the license with the Commerce Admin or Merchandiser permission set.

## Licenses for External Users

Purchase enough external user licenses to support the authentication and purchasing activity that you expect on your store. Choose between member-based licenses and login-based licenses.

B2B External User License (Member-Based)

- For buyer users—An External Apps license gives users the minimum access to use B2B Commerce features.
- For buyer managers or buyers who need access to other buyers—B2B Commerce requires a Customer Community Plus or higher license to access other buyers, role-based sharing, reports, and other objects beyond B2B objects.

B2B External Login License (Login-Based)

- For buyer users—An External Apps Login licenses gives users the minimum access to use B2B features. Obtain the External Apps login license via the Registered Shopper SKU.
- For buyer managers or buyers who need access to other buyers—B2B Commerce requires a Customer Community Plus Login or higher license to access other buyers, role-based sharing, reports, and other objects beyond B2B objects.

For information about B2B External Logins (Per Month) licenses for the Enterprise, Performance, and Unlimited Editions, see the Customer Community Plus Login license at [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&language=en_US).

You can also apply licenses that you’ve already purchased toward your B2B Commerce activity. For more information about which licenses to purchase to support your store activity, or to disable a license that you've purchased, contact your Salesforce account executive.

#### See Also

- [D2C Commerce Licenses and Allocations](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/comm_b2c_licenses.pdf)
- [Connected Commerce Licenses and Allocations](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/comm_connected_commerce_licenses.pdf)
- [Commerce Personas and Permissions](https://help.salesforce.com/s/articleView?id=commerce.comm_personas.htm&release=264.0.0&type=5 "A typical B2B implementation involves several task-based personas, such as commerce administrator, merchandiser, developer, and shopper.")
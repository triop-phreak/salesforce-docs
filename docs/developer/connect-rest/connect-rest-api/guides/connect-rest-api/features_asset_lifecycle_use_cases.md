---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8271a7b1b7dbccb4010f00e76f04cc24e970a59b9ef3783fdb33cce8f5b28d2
title: Customer Asset Lifecycle Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/connect-rest/connect-rest-api/guides/connect-rest-api/features_asset_lifecycle_use_cases.md
canonical_url: https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_asset_lifecycle_use_cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da4e21ae546939342681cf3f04660c6749e9ac9a9f2003aaee43c4ebdb2b450a
products:
  - Salesforce Platform
---
# Customer Asset Lifecycle Management

Use Customer Asset Lifecycle Management resources to make lifecycle-managed asset data available for sales and account reps to view in Lightning Experience.

## Permissions

To use Customer Asset Lifecycle Management APIs, you must have the **Access Customer Asset Lifecycle Management APIs** and **API Enabled** permissions and Read access to the Asset, Asset Action, Asset Action Source, and Asset State Period objects.

## Usage

- Set the seconds in the start time of each asset state period to 00 (for example, 2020-01-17T12:30:00+00:00) and in the end time to 59 (for example, 2020-01-18T12:29:59+00:00).
- The start date of the earliest asset state period that you create during a `generate` call can’t be changed after the call is completed.
- When you change an asset, all subsequent asset state periods are deleted.
- Customer Asset Lifecycle Management stores date and time data in Coordinated Universal Time (UTC).

## Assets and Lifecycle-Managed Assets

An asset is a lifecycle-managed asset when the `HasLifecycleManagement` field is set to `True`. Each lifecycle-managed asset must be related to an account and a product.

## Asset State Periods

An asset state period represents a product’s amount, quantity, and monthly recurring revenue for a defined period. Each asset state period must start one second after the previous period’s end date, and it must span 24-hour increments.

- **[Example: Generate a Lifecycle-Managed Asset](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_asset_lifecycle_create_examples.md)**  
  Review examples of using Connect REST API to create an asset and start tracking its quantity, amount, and monthly recurring revenue over its lifecycle.
- **[Example: Change a Lifecycle-Managed Asset](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_asset_lifecycle_change_examples.md)**
  Review an example of using Connect REST API to amend an asset after a new lifecycle event.
- **[Example: Cancel a Lifecycle-Managed Asset](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/features_asset_lifecycle_cancel_examples.md)**
  Review an example of using Connect REST API to cancel an asset to reflect an early cancellation.

## See Also

- [_Salesforce Help_: Understand What Your Customers Have Bought by Using Customer Asset Lifecycle Management](https://help.salesforce.com/articleView?id=lifecycle_mgmt.htm)

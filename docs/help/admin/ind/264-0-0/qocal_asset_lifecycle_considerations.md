---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90dd901e0dc56fe72c705621a0adf76ac73861792d0aa438f52dbb05dbcef8e3
title: Asset Lifecycle Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_asset_lifecycle_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_asset_lifecycle_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a71fda1604cf576a54de08043d78aa9dbe28f29a13b5a9b8e0dbf24f70385746
description: This topic details known limitations for the Asset Lifecycle features of Transaction Management.
products:
  - Revenue Cloud
release: "264"
---
# Asset Lifecycle Considerations

This topic details known limitations for the Asset Lifecycle features of Transaction Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

## Important Considerations

- When you amend, renew, or cancel assets, Asset Lifecycle Management runs a nightly process to keep important fields up to date: Current Quantity, Current Amount, Current Monthly Recurring Revenue (MRR), and Current Lifecycle End Date.
- When you renew a bundle that includes one-time products, the system doesn't create Asset Contract Relationship (ACR) records for those products. Renewal of one-time products isn't supported. The system sets the action to No Change and the quantity to zero, which prevents assetization. To manage ACRs for one-time products after renewal, manually create the ACR directly from the asset record on the account. See [Create Asset Contract Relationships](https://help.salesforce.com/s/articleView?id=ind.qocal_create_asset_contract_relationship.htm&language=en_US).
- When amending or renewing an asset, you can't change its price book or currency. The amendment or renewal transaction uses the same price book and currency as the initial sale. To renew an asset in a different currency or price book (for example, USD to EUR), cancel the existing asset at term end and create a new quote and order in the target currency and price book.

- **[Amendment, Renewal, and Cancellation Constraints](https://help.salesforce.com/s/articleView?id=ind.qocal_amendment_renewal_and_cancellation_constraints.htm&release=264.0.0&type=5)**  
    Understand system limitations, validation errors, and recommended approaches when amending, renewing, or canceling assets.
- **[Usage Selling Assets Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_usage_selling.htm&release=264.0.0&type=5)**  
    Understand the limitations and behaviors of usage-based assets before setting up or selling usage products. Reviewing these requirements ensures accurate grant management, consumption tracking, and account binding throughout the asset lifecycle.
- **[Renewal Rate and Grant Sourcing Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_renewal_rate_and_grant_sourcing_consideratins.htm&release=264.0.0&type=5)**  
    Review these behaviors before renewing usage-based assets.
- **[Field and Price Amendment Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_field_and_price_amend_important_considerations.htm&release=264.0.0&type=5)**  
    Familiarize yourself with the specific requirements for using Field Amendments and Price Amendments to update asset details and adjust pricing effectively. Understanding these technical mappings and supported fields helps you accurately reflect amendments in asset state periods (ASPs) and audit trails.
- **[Transaction Rollbacks Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_rollback_important_considerations.htm&release=264.0.0&type=5)**  
    Understand the requirements and limitations of the rollback feature to reverse the most recent transaction on an asset. Familiarizing yourself with these rules ensures data integrity and helps you determine when a transaction is eligible for reversal.
- **[Changing Subscription End Dates of Termed Assets Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_amend_renew_end_date_important_considerations.htm&release=264.0.0&type=5)**  
    Understand the requirements and limitations for modifying subscription end dates during amendments and renewals. Familiarizing yourself with these rules helps you accurately lengthen or shorten a subscription's term to meet evolving customer needs.
- **[Zero-Quantity Quote Detail Lines Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_zero_quantity_considerations.htm&release=264.0.0&type=5)**  
    Zero-quantity quote detail lines appear when the lifecycle transaction state must be preserved even though the effective quantity for a period equals zero.
- **[Asset Transfer Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_asset_transfer_important_considerations.htm&release=264.0.0&type=5)**  
    Familiarize yourself with the requirements and limitations for moving assets between accounts to ensure data consistency and compliance. Reviewing these constraints helps you manage quantities, price books, and product types correctly during the transfer process.
- **[Swap, Upgrade, and Downgrade Amendments Considerations](https://help.salesforce.com/s/articleView?id=ind.qocal_swap_upgrade_downgrade_important_considerations.htm&release=264.0.0&type=5)**  
    Familiarize yourself with the requirements and restrictions for processing swaps, upgrades, and downgrades as specialized types of amendments. Understanding these constraints ensures accurate lifecycle management and prevents transaction errors during asset modification.
- **[Considerations for Assets with Future-Dated Changes](https://help.salesforce.com/s/articleView?id=ind.qocal_future_dated_order_amendments_important_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when amending, renewing, canceling, transferring, or swapping assets with future-dated changes.
- **[Considerations for Assets with Backdated Changes](https://help.salesforce.com/s/articleView?id=ind.qocal_considerations_for_assets_with_backdated_changes.htm&release=264.0.0&type=5)**  
    These considerations apply when you amend, renew, or cancel an asset with an effective date in the past.
- **[Add Assets Considerations for Amendment and Renewal Quotes and Orders](https://help.salesforce.com/s/articleView?id=ind.qocal_add_assets_considerations_for_amendment_and_renewal_quotes_orders.htm&release=264.0.0&type=5)**  
    Before you add assets to an amendment or renewal quote or order, understand how the Contract lookup field and Quote Start Date affect which assets are eligible to appear in the Add Assets modal.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d99e9fc25fd62b14e225753bd0b8af4ac05b77d7148dbc1c6cac6bd56fc04cb1
title: Loyalty Events and Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_billable_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_billable_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a37816df97536686e77ba3795f479a8e593072be5164d627fc535a99a776bf2c
description: Loyalty Management licenses grant a set number of event entitlements when your contract is activated. Accrual events and custom events consume those entitlements. Gain real-time visibility into your Loyalty Management event consumption by using Digital Wallet.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Events and Digital Wallet

Loyalty Management licenses grant a set number of event entitlements when your contract is activated. Accrual events and custom events consume those entitlements. Gain real-time visibility into your Loyalty Management event consumption by using Digital Wallet.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong> and&nbsp;<strong>Unlimited</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important This event consumption model applies to contracts that start or renew on or after December 1, 2026. To learn how usage is billed for earlier contracts, refer to your contract or contact your account executive.

## Licenses that Use Event-Based Consumption Model

These licenses grant event entitlements and provide the following entitlement counts:

 
| License | Event Entitlements |
| --- | --- |
| Loyalty Management - Starter | 1 million |
| Loyalty Management - Growth | 15 million |
| Loyalty Management - Advanced | 50 million |

Event entitlements are granted for the full contract term, with no daily or monthly caps. To get more entitlements than your license includes, purchase the Loyalty Events add-on, which grants 1 million additional events per add-on.

## Event Types That Consume Credits

Here are the types of events that consume billable event entitlements.

 
| Event Type | Description |
| --- | --- |
| Accrual Event | An activity that creates a transaction journal associated with the Accrual journal type. |
| Custom Event | An activity that creates a transaction journal associated with any custom journal type you have defined. |

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important Customer may migrate historical loyalty events from a legacy system into Loyalty Management by setting the Creation Source Type field (CreationSourceType) on Transaction Journal records to “Import.” Transaction Journal records for which the Creation Source Type field is set to “Import” will not count toward Customer’s Loyalty Events entitlement. Customer may use the “Import” value solely for the purpose of migrating historical loyalty events from Customer’s legacy systems. Customer must not set the Creation Source Type field to “Import” on any Transaction Journal record that represents a loyalty activity occurring after Customer’s production go-live date for Loyalty Management. For regular loyalty activities occurring on or after the production go-live date, the Creation Source Type field may be left blank. Any use of the “Import” value in violation of this restriction will be counted as Loyalty Events usage, and Customer will be responsible for the applicable fees.

For more information on how usage is billed, refer to your contract or contact your account executive.

## Digital Wallet

Loyalty Management provides access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Use Digital Wallet to track your org's usage. See [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Learn About Journal Types and Subtypes](https://help.salesforce.com/s/articleView?id=xcloud.journal_type_subtype.htm&release=264.0.0&type=5 "Journal types and subtypes help categorize transaction journals. Specifying the journal type and subtype of a transaction journal helps you to design processes that process transaction journals based on their type and subtype. For example, you create transaction journals of the type Accrual and subtype Member Enrollment to credit points to members for joining a loyalty program. Now you can design a process to credit points to new members when the member’s transaction type is Accrual and subtype is Member Enrollment.")
- [_Salesforce Help_: Process Transaction Journals in Real Time](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&language=en_US)
- [Rate Card for Loyalty Management](https://www.salesforce.com/marketing/loyalty-management-rate-cards/)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b319ee365416af223e0d4b0f42ca8be630fd7e5e5f14bed1147074bf08071e1a
title: Multi-Contract Consumption in Digital Wallet
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_multiple_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_multiple_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 199470458eba943cb92e9ace45bad8e8dd77ecc84a3ef7c04e529b517e69667d
description: A multi-contract scenario happens when your company purchases the same Digital Wallet entitlement under multiple contracts on the same org. Learn how to identify a multi-contract sceanrio in Digital Wallet.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Multi-Contract Consumption in Digital Wallet

A multi-contract scenario happens when your company purchases the same Digital Wallet entitlement under multiple contracts on the same org. Learn how to identify a multi-contract sceanrio in Digital Wallet.

## What Does Multi-contract Consumption Look like in Digital Wallet?

Let’s pretend your org purchases the Digital Wallet-enabled Data Cloud SKU, which comes with entitlements for Data Services Credits and Data Storage Allocation. Then in the same org, your company purchases the Digital Wallet-enabled Einstein 1 SKU which also includes Data Service Credits and Data Storage Allocation. In this scenario, you see two cards on your homepage in Digital Wallet (one for each of your entitlements):

- Data Services Credits card
- Data Storage Allocation card

All Data Services consumption credits that were purchased via the Data Cloud SKU and the Einstein 1 SKU are pooled in the Data Services Credits card.

All Data Storage Allocation capacity that was purchased via the Data Cloud SKU and the Einstein 1 SKU is pooled in the Data Storage Allocation card.

Additionally, Digital Wallet shows “Multiple” under “Contract” on each card. When you click Multiple, you see a list view of all the contracts containing the entitlement associated with that card and how the usage has been drawn down from each contract.

## Draw Down from Multiple Contracts

The best way to understand overages and usage draw down in a multi-contract scenario is to check the rate card associated with your product or SKU. To find yours, see [Digital Wallet-enabled Products and Rate Cards.](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enabled_products_rate_cards.htm&release=264.0.0&type=5 "Consumption-based products that have been enabled in Digital Wallet have an associated consumption card on the Consumption Cards tab in Digital Wallet. You can also find links to each product’s rate card and information on what counts as usage (usage types).")
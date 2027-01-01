---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 39f726c0828d59aa1e4e074d4a215f9f41d5e83c9938ba975549c29101cbe61b
title: Renew a Bundle Without Renewing a Termed Child Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_transaction_management_skip_child_component_renewal.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_skip_child_component_renewal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 822fbd1ffd3ccaf2f6d95d301bf7289ef73c1a4b4e510e350caf4398c5d8a08b
description: Renew a bundle and exclude a termed child component without creating a one-day credit on the renewal quote.When both the root bundle and the child component are term subscriptions, the renewal quote sets the action for the cleared component to No Change and the subtype to Skip Renew. The subscription for the child component ends on its original term end date while the root bundle renews for another term, and no credit is created. Previously, when you renewed a bundle and cleared a termed child component in the configurator, the renewal quote canceled that component for one day and showed a one-day credit.
products:
  - Cross Cloud
release: "264"
---
# Renew a Bundle Without Renewing a Termed Child Component

Renew a bundle and exclude a termed child component without creating a one-day credit on the renewal quote.When both the root bundle and the child component are term subscriptions, the renewal quote sets the action for the cleared component to No Change and the subtype to Skip Renew. The subscription for the child component ends on its original term end date while the root bundle renews for another term, and no credit is created. Previously, when you renewed a bundle and cleared a termed child component in the configurator, the renewal quote canceled that component for one day and showed a one-day credit.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions.

**How:** In Revenue Settings, select **Skip renewal of optional child product preference**, then configure and activate the renewal quote from the configurator.

.
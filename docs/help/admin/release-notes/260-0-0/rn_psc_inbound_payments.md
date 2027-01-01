---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6359b663814101a3bdd6a0fe4990e5d2dda24b3b800495f72b8b25e2f77e9f7
title: Collect Fees for Public Sector Services with Inbound Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_psc_inbound_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_psc_inbound_payments.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfd4513ab64f877ab5ed156306a75b4b5850b9cc21a68ed0a2ed13fbffd2cbc3
description: Help constituents pay for services, such as license and permit applications, directly on your public facing portal. By using Inbound Payments, you can embed a secure checkout flow into your Experience Cloud site. This integration helps constituents settle fees digitally and gives agency employees real-time visibility into payment status, reducing manual reconciliation and ensuring compliance before application approval.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Collect Fees for Public Sector Services with Inbound Payments

Help constituents pay for services, such as license and permit applications, directly on your public facing portal. By using Inbound Payments, you can embed a secure checkout flow into your Experience Cloud site. This integration helps constituents settle fees digitally and gives agency employees real-time visibility into payment status, reducing manual reconciliation and ensuring compliance before application approval.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where Agentforce Public Sector, formerly Public Sector Solutions, is active.

**Why:** Previously, agencies used disparate systems or in-person processing to collect fees, which disconnected payments from application records. With Inbound Payments, you control financial transactions directly within Salesforce. This integration links payments to specific requests, reducing disputes. Compliance officers verify payment completion before authorizing services.

**How:** In Setup, configure your Service Catalog to define services and associated regulatory fees. Set up your payment gateway, such as Stripe or Adyen, by using Salesforce Payments. Then, add the Payment component to your Experience Cloud Lightning Web Runtime (LWR) site pages to expose the cart and checkout flow to constituents.
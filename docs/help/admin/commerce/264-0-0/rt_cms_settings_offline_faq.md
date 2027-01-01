---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b32fea883af4854985fd379ffa3ba4c1b0766a4d63a998c3890db6f426a0234
title: Offline Support Frequently Asked Questions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_offline_faq.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_offline_faq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc06e1221b69ec591e9181345ed9399618ffa2c09fe70855a702ee0893f5f9cc
description: Get answers to frequently asked questions about Point of Sale (POS) offline support.
products:
  - Commerce
release: "264"
---
# Offline Support Frequently Asked Questions

Get answers to frequently asked questions about Point of Sale (POS) offline support.

## If using both Wi-Fi and cellular connections, are there any steps needed to avoid issues?

Yes, customers using both Wi-Fi and cellular connections should make sure that their Cellular iPad can still connect to their Store LAN peripherals.

## Is LTE backup or 3G recommended for the device?

We suggest using LTE backup for better reliability. Setting up a Cellular HotSpot with an LAN cable connection to the Wi-Fi router can establish continuous connectivity.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_warning.png)

Warning This process isn't an easy switch over and can cause a temporary glitch for the POS system.

## When discussing LAN components, do users need to use all physically connected or Bluetooth devices for dual connectivity?

Bluetooth connectivity isn't affected if the network goes down. However, if many peripherals use Bluetooth, it increases the failure rate due to interference. Moreover, relying solely on Bluetooth limits mobility, especially for nonfixed registers.

## How is the associate able to log in to the register while it is in offline mode?

Associates can log in to the register in offline mode because their credentials are stored in the register's offline database. Since store associate credentials are not retrieved through a feed, the synchronization of the register's offline database occurs when an associate logs in while the register is online.

## Is there a configuration to trigger offline mode based on poor network performance, aside from a complete WAN/LAN outage?

Currently, there is no automated configuration to trigger offline mode based on low or poor network performance. We recommend training associates to manually switch to offline mode if they notice slow performance or unexpected behavior in the system. This allows them to continue processing transactions without disruption.
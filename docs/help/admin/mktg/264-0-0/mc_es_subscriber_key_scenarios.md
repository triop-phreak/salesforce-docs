---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dddd166e0440ff3f5e1f9675157f8e2f8691b1adf29ff28789da9cb131ebab1c
title: Subscriber Key Scenario in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_subscriber_key_scenarios.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_subscriber_key_scenarios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e40b6e5ac90df8db4c8b94b77f79a6a9a52faaac719dd4fb8136c389a8d162a
description: Review a scenario on using a subscriber key in Email Studio.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Subscriber Key Scenario in Marketing Cloud Engagement

Review a scenario on using a subscriber key in Email Studio.

The Northern Trail Outfitters loyalty program allows families to opt-in together with a single email address. The marketer responsible for the loyalty program wants to send birthday discount coupons for each member in the family. The marketer uses a subscriber key using the loyalty card ID. Subscriber key allows each member of the family to share the email address but have separate subscriber attributes. Subscriber key also allows the email address to appear on the birthday list multiple times if multiple members of the family have the same birthday. The Cruz family opts into the loyalty program with the same email address, and their twin daughters have the same birthday.

When the marketer refreshes the birthday group on the twins' birthday, the system collects each unique subscriber key with a DOB value equal to the current date. Even though Lisa and Jill share an email address, each appears separately in the group.

When the birthday email goes out to the Loyalty Birthday List, Lisa and Jill each receive a separate email to their family's shared address.

![Loyalty Program Scenario Lisa's Email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/mc_email/images/happy-birthday-lisa.jpg) ![Loyalty Program Scenario Jill's Email](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_email-264-0-0-production-enus/d1dd2a58-1d94-4c07-9d6f-d80dc377f3b9/mc_email/images/happy-birthday-jill.jpg)
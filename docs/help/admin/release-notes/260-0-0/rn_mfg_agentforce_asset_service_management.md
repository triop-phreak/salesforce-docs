---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b54a1df4f057e64d0b322b7835000f248009ccfd407d5e38241e7cb3fed0f41d
title: Efficiently Manage Coverages for Proactive Customer Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_mfg_agentforce_asset_service_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_mfg_agentforce_asset_service_management.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e2f202f1dcd25aa24a9282c37c48fe1f4667fd648c9ef8275f3227b7df3c6b3
description: Improve proactive customer service by using the enhanced features of the Asset Service Estimation agent topics as part of the Asset Service Management agent. Efficiently select price books for a chosen service work type, the relevant products and their quantities. Choose to specify a different coverage for each product and simplify the process of incorporating asset warranties, entitlements, or service contracts. Create a more enriched quote with the specific discount details for each selected product. Create work orders with an asset’s account ID and with the asset name and work type name in the subject.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Efficiently Manage Coverages for Proactive Customer Service

Improve proactive customer service by using the enhanced features of the Asset Service Estimation agent topics as part of the Asset Service Management agent. Efficiently select price books for a chosen service work type, the relevant products and their quantities. Choose to specify a different coverage for each product and simplify the process of incorporating asset warranties, entitlements, or service contracts. Create a more enriched quote with the specific discount details for each selected product. Create work orders with an asset’s account ID and with the asset name and work type name in the subject.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing Edition.

**Who:** To use the Asset Service Estimation topic, users need the Agentforce Default Admin, Scheduler, Einstein For Manufacturing, Industry Service Excellence, Prompt Template Manager, Prompt Template User, and Industries Field Service permission sets.

**Why:** Manual service estimation processes can be error-prone and slow, particularly when calculating costs with multiple entitlements, warranties, and discounts. The agent streamlines selection of entitlement coverage, applies automated discounts, and calculates prices per quote line item, improving quote accuracy, decision-making, and service efficiency for your users.

**How:** To give users the ability to manage asset services for customers by using an AI agent, in Setup, on the Agentforce Agents page, click **New Agent**. Then, select the Asset Service Management agent in Agent Builder.

To use the Asset Service Estimation topic, launch the Agentforce panel, and specify an utterance, such as ‘Give me repair estimates for this Asset.’
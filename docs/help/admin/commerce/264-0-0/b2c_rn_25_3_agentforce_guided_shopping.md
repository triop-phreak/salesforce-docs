---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c36c13819f2756d872f7c8b61ea3ad1203223a29b1f04a9eab16fa7258a479b
title: Augment the Customer Shopping Experience with an AI-Powered Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/b2c_rn_25_3_agentforce_guided_shopping.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.b2c_rn_25_3_agentforce_guided_shopping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ae4c2e7e692d4e459e19e4cc7192ef2464d72e9e72d5919b93030347241dbcd
description: Agentforce for Guided Shopping helps your store’s customers find the products they need to make informed purchase decisions. The generative AI-powered agent provides personalized, real-time guidance throughout the shopping journey, from product discovery to checkout and retrieving order details.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Augment the Customer Shopping Experience with an AI-Powered Assistant

Agentforce for Guided Shopping helps your store’s customers find the products they need to make informed purchase decisions. The generative AI-powered agent provides personalized, real-time guidance throughout the shopping journey, from product discovery to checkout and retrieving order details.

**When:** Agentforce for Guided Shopping is available starting mid March 2025.

****Where:**** This change applies to B2C Commerce and requires Service Cloud or Sales Cloud in Unlimited, Professional, or Enterprise editions.

**Who:** This change is available to customers with the B2C Commerce Cloud license and the Agentforce add-on.

**How:** Before using the agent, configure a connection between Agentforce and your B2C Commerce store.

In Account Manager, set up OCAPI and install the concierge reference cartridge. In your Salesforce org, create an OCAPI external and named credential, update the remote site settings, and create or update a permission set to grant the agent access to the credentials.

In the Quick Find box, enter Agents, select **Agents**, and then click **New Agent**. Select the **Agentforce for Guided Shopping - B2C** template and follow the prompts.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/images/icon_note.png)

Note For Beta customers, the ShopperCopilotB2C named credential was renamed to B2CShopApi. In your Salesforce org, from Setup, replace ShopperCopilotB2C with B2CShopApi in your named credential details.

![A list of agent template options](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-b2c_commerce_release_notes-264-0-0-production-enus/4ec7e638-d25e-4c65-96ec-ec874bcf5183/b2c_commerce_release_notes/images/b2b_commerce_agent_guided_shopping_template.jpg)

#### See Also

- [Agentforce for Guided Shopping - B2C](https://help.salesforce.com/s/articleView?id=cc.b2c_agent_guided_shopping.htm&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba3f21053c90860c61640f3055f9c8e8eacb35cdc99b644c81429e6e6365c7bf
title: Customize Context Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/customize_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.customize_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70c259f334cb3c4058af94eb7b7323f440e2562afba7787377b61cc6acdb4ab1
description: Configure your context definition, pricing procedures, rules library, and Dynamic Revenue Orchestrator settings for Revenue Cloud for Communications.
products:
  - Communications
release: "264"
---
# Customize Context Definition

Configure your context definition, pricing procedures, rules library, and Dynamic Revenue Orchestrator settings for Revenue Cloud for Communications.

1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
2. Create a custom context definition by cloning the ConsumerSalesContext context definition.
3. Enter a name for your context definition, and save your changes.
4. On the Custom Definitions tab, select your context definition, and then click **Edit**.
5. Add your custom attributes, for example, attributes like RecipientCity\_\_c of type STRING (INPUT OUTPUT) for locations, RecipientGroupMemberCount\_\_c of type Number (INPUT OUTPUT) for recipients count, or RecipientGroupExpectedCount\_\_c of type NUMBER (INPUT OUTPUT) for expected recipients count.
6. Save your changes.
7. Click **Activate**.

**Note**: If a user uses an extended version of SalesTransactionContext with custom attributes that are used in the pricing procedure, those custom attributes must also be defined in the extended version of the ConsumerSalesContext context definition. If not, cloning the pricing procedure to use the ConsumerSalesContext context definition returns an error indicating which fields are missing.

## Set Up Pricing Procedures

The CME usage subtype doesn't support the legacy PromotionExecution element. Replace it with the Advanced Promotion Pricing element.

1. From the App Launcher, select **Pricing Procedures**.
2. Open the pricing procedure.
3. Click **Clone**, and then select the Communication, Media, Energy & Utilities usage subtype.
4. Change the context definition to the custom context definition that you created in Customize Context Definition.
5. Save your changes.
6. In **Revenue Settings** or the **Procedure Plan**, update the pricing procedure reference to the new pricing procedure. If the pricing procedure is created from the Expression Set Template, remove unused elements, for example, Price Revision and Derived Pricing, as these are incompatible with the Advanced Promotion Pricing.
7. Remove the list group block containing the old PromotionExecution element and save the pricing procedure.
8. Clone and create a new pricing procedure with the CME usage subtype.
9. Add the **Advanced Promotion Pricing** element, and save your changes.
10. Click **Activate**.

## Update the Rules Library

1. From the App Launcher, select **Rules Libraries**.
2. Search for and open the CME Rules Library.
3. Select **Rule Library Versions**.
4. Click **Edit**.
5. Change the context definition field to the custom context definition that you created in Customize Context Definition.
6. Save your changes.

## Update the Dynamic Revenue Orchestrator Context Definition

1. From Setup, in the Quick Find box, enter Dynamic Revenue Orchestrator, and select **Context Definition Settings**.
2. Change the context definition field to the custom context definition that you created in Customize Context Definition.
3. Select or confirm the context nodes that apply to your configuration.
4. Save your changes.
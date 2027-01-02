---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 08638b1cd91e9cfbabead52d506cafe632382a662567e500bd80637cb9927515
title: Set Model Costs for Spend Tracking
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/agent-fabric/models-costs-manage.md
canonical_url: https://docs.mulesoft.com/agent-fabric/models-costs-manage
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b03edebe6a4d7e4c24fb90d5ed1c7368dd6eae9f615ce90df52f0785147a32b6
description: MuleSoft Documentation Site
products:
  - Agent Fabric
latest: true
---
---
product: Agent Fabric
keywords: models, model costs, cost per token, input tokens, output tokens, spend tracking, budgets, model proxies, cost management
---

# Set Model Costs for Spend Tracking

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Set a cost for each model so usage translates into spend tracking. The **Models** page lists the AI
models available in your organization. Wallet budgets can cap spend or token count. Spend caps use
the model costs that you set here.

## Before You Begin

To set model costs, you need:

- An Anypoint Platform account.

- API Manager permissions:

  - API Manager: API Creator

  - API Manager: View APIs Configuration

  - API Manager: Manage APIs Configuration

  API Manager permissions apply to individual environments. Grant permissions in each environment
  where you need them.

  For more information, see [Agent Fabric Permissions](https://docs.mulesoft.com/agent-fabric/get-started#permissions).

## View Models

The **Models** page lists available models, the proxies that use them, and any costs you have set.

1.  From **Portfolio** > **Model Proxies**, select **Models**.

2.  Review the list of available models.

3.  To see details for a model, select its name.

    The model detail page shows the model proxies that use the model and the model’s configured
    costs if applicable.

## Edit Model Costs

Model costs drive spend and budget calculations. Set a cost per token for each model that you use.

1.  From **Portfolio** > **Model Proxies**, select **Models**.

2.  Select a model, for example, `Claude 3.5 Haiku`.

3.  Select **Edit** from the **Actions** menu.

4.  Enter the **Cost per 1M Input Tokens**, for example, `0.01`.

5.  Enter the **Cost per 1M Output Tokens**, for example, `0.05`.

6.  Select **Save changes**.

If a model has no configured cost, then spend tracking and spend-based wallet budgets treat that
model’s usage as zero. Token-based wallet budgets still count tokens. See
[Cap Spend for Callers of Model Proxies](https://docs.mulesoft.com/agent-fabric/model-wallets-manage).

> [!NOTE] You can set a wallet budget as a dollar amount or as a token count.
>
> A model without a configured cost is still blocked when a token-count budget limit is reached. The
> model proxy counts that model’s tokens and blocks further requests when usage reaches the token
> limit. That block is based on token usage, not dollar spend.
>
> Spend tracking and a dollar budget treat usage of a model with no configured cost as zero, so a
> dollar spend limit does not apply. To cap the model by dollar spend, set the cost per token for
> the model first. See [Cap Spend for Callers of Model Proxies](https://docs.mulesoft.com/agent-fabric/model-wallets-manage).

## See Also

- [Cap Spend for Callers of Model Proxies](https://docs.mulesoft.com/agent-fabric/model-wallets-manage)

- [Manage Costs and Token Usage](https://docs.mulesoft.com/agent-fabric/costs-manage)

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

  For more information, see [Agent Fabric Permissions](get-started#permissions).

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
[Cap Spend for Callers of Model Proxies](model-wallets-manage).

> [!NOTE] You can set a wallet budget as a dollar amount or as a token count.
>
> A model without a configured cost is still blocked when a token-count budget limit is reached. The
> model proxy counts that model’s tokens and blocks further requests when usage reaches the token
> limit. That block is based on token usage, not dollar spend.
>
> Spend tracking and a dollar budget treat usage of a model with no configured cost as zero, so a
> dollar spend limit does not apply. To cap the model by dollar spend, set the cost per token for
> the model first. See [Cap Spend for Callers of Model Proxies](model-wallets-manage).

## Model-Cost Propagation to Proxies

Spend enforcement happens at the gateway, not on the **Models** page. The page stores the costs that
you set. API Manager propagates those costs to the Model Based Routing policy configuration of the
model proxies that use the model. The legacy Model Wallet Token Rate Limit policy relies on the
pricing in that deployed configuration to calculate US dollars (USD) consumption.

Because spend enforcement depends on pricing in the deployed policy configuration:

- A cost that you set on the **Models** page limits spend only after the pricing is available in the
  deployed configuration of the proxy that handles the request.

- Pricing changes reach existing proxies through a background update that isn’t instant, and the
  **Models** page doesn’t confirm that the gateway applied the update.

- Requests that the gateway processes before it applies an update use the previous pricing, or no
  pricing.

### Missing or Outdated Pricing

If pricing for a model is missing from the deployed configuration:

- The wallet skips the USD charge for the request and logs a warning.

- The wallet can still record token usage.

- A spend-based budget doesn’t reflect the usage, so usage can go uncharged even though the
  **Models** page shows a cost for the model.

The gateway matches pricing by model ID. The model ID in the deployed configuration must exactly
match the model ID of the model that has a cost on the **Models** page.

### Verify Pricing and Identify Skipped Charges

If a spend-based budget isn’t increasing as expected:

1.  On the **Models** page, confirm that the model has a cost set.

2.  Confirm that the Model Based Routing policy configuration for the model proxy includes pricing
    for the model, and that the model ID matches exactly.

3.  Check the gateway logs for a warning that pricing is missing, which indicates that the wallet
    skipped the USD charge for a request.

4.  Compare the wallet’s token usage with its spend. If token usage increases but spend stays at
    zero, pricing might be missing.

To force an update on all the Model Based Routing policies that use a provider’s models, change the
price of one of that provider’s models.

## See Also

- [Cap Spend for Callers of Model Proxies](model-wallets-manage)

- [Manage Costs and Token Usage](costs-manage)

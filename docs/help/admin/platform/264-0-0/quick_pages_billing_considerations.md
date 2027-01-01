---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80d206b395b67ceb3d13e18dd444e2dbd98e8a5053398feecd21adb990beec6f
title: Billing Considerations for Quick Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/quick_pages_billing_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.quick_pages_billing_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 90873b2496369e71ac78b4216f90d97f60852318d16e36544e0039b340e7b5ad
description: "To use Quick Pages, all users start on the free access plan, which provides a daily allowance for the entire org. For users who have access to a paid plan, the paid plan takes over each day when the org’s free allocation runs out. Two paid access plans are available: Flex Credits and Unmetered usage."
products:
  - Salesforce Platform
release: "264"
---
# Billing Considerations for Quick Pages

To use Quick Pages, all users start on the free access plan, which provides a daily allowance for the entire org. For users who have access to a paid plan, the paid plan takes over each day when the org’s free allocation runs out. Two paid access plans are available: Flex Credits and Unmetered usage.

The paid plans have slightly different org requirements.

- Flex Credits requires Einstein Generative AI, Data 360, and Digital Wallet.
- Unmetered requires the Flex Credits setup plus the Unmetered Platform Developer and Admin AI User license.

The free plan doesn’t require any of those features. In Developer and Performance editions, Quick Pages is available only via the free plan.

## Large Language Model Support

The default model for Quick Pages is Claude Sonnet 5.5. If your org has access to that model, you can’t switch to another model. If your org doesn’t have access to the default model, Quick Pages automatically uses a fallback model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d528e59">Access Plan</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d528e62">Models Available</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d528e65">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Access Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d528e59 ">Free Plan</td>

            <td data-label="Models Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d528e62 ">
              <p>Claude Sonnet 5.5 (default)</p>
              <p style="margin-bottom:0;">GPT Sol 6.1 (fallback)</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d528e65 ">This plan offers a shared daily allowance for the whole org, 60 requests or 1.2
              million tokens per day, whichever is reached first. </td>

          </tr>
          <tr class="">
            <td data-label="Access Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d528e59 ">Paid plan: Unmetered</td>

            <td data-label="Models Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d528e62 ">
              <p>Claude Sonnet 5.5 (default) </p>
              <p style="margin-bottom:0;">Claude Sonnet 5, Claude Opus 5.5, GPT 6.1 Sol
                (fallback)</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d528e65 ">This plan offers a per user, per month allowance, 3,500 requests or 50 million
              tokens, whichever is reached first. Limits reset every 30 days after first use. When
              users reach the limit, you can switch them to flex credit (metered) usage by
              removing the unmetered permission. See <a href="https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&amp;type=5&amp;language=en_US" target="_blank">Unmetered Platform Developer and Admin AI User
                Permission Set License</a> for more information.</td>

          </tr>
          <tr class="">
            <td data-label="Access Plan" class="slds-cell-wrap" style="vertical-align:top;" headers="d528e59 ">Paid plan: Flex Credit (Metered)</td>

            <td data-label="Models Available" class="slds-cell-wrap" style="vertical-align:top;" headers="d528e62 ">
              <p>Claude Sonnet 5.5 (default) </p>
              <p style="margin-bottom:0;">Claude Sonnet 5, Claude Opus 5.5, GPT 6.1 Sol
                (fallback)</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d528e65 ">This plan charges per prompt, with no cap. See <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&amp;type=5&amp;language=en_US" target="_blank">Large Language Model Support</a> for information
              about Prompt Usage Types.</td>

          </tr>
        </tbody>
      </table>

Viewing, sharing, or deleting a page doesn’t consume request or allocation tokens. Each conversation with the Quick Pages agent consumes request and token allocations. Both counters run simultaneously. A single large request can be split into multiple requests based on the number of tokens consumed and can exhaust the token limit before the request count is exhausted.

The default model, Claude Sonnet 5.5, uses the Standard Prompt Usage Type. If you don’t use the default model, it’s possible that the fallback model will use a less or more expensive Prompt Usage Type. Monitor your usage in Digital Wallet.

Token usage is tracked independently of model. The Flex Credit multiplier depends on the Prompt Usage Type defined for the selected model. See [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5&language=en_US) for models and their associated Usage Types.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-quick_pages-264-0-0-production-enus/a13fe3d8-09cc-41b6-ad29-c3e3215b588d/images/icon_note.png)

Note If Claude Sonnet 5.5 is unavailable in your region and you want to use it for Quick Pages, turn off **Enable In-Region Model Requests Only** in **Setup** | **Einstein Setup**.

## Usage Types Billed by Quick Pages

Quick Pages uses generative AI to ingest, store, and process data. In the paid plans, you’re billed in these categories when you use Quick Pages. Before you turn on this feature, work with your Salesforce account team to confirm license availability and confirm rates for paid credits. You can give users access to Flex Credits, Unmetered usage, or both.

To assign the required licenses and permission sets to users so they can access either paid plan, see Assign Licenses for Quick Pages.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-quick_pages-264-0-0-production-enus/a13fe3d8-09cc-41b6-ad29-c3e3215b588d/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org’s usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&type=5&language=en_US).

**Metered Usage via Flex Credits**

Metered usage of Quick Pages is billed via Flex Credits.

  
| Card | Type | Description |
| --- | --- | --- |
| Flex Credits | Prompt Usage | Requests are calculated using Prompt Usage Types. The Prompt Usage Type (Starter, Basic, Standard, or Advanced) is determined by the large language model (LLM) used. Each Prompt Usage Type includes the processing of up to 2,000 input and output tokens. Requests are counted in 2,000-token increments and rounded up. Requests that exceed this limit are metered as multiple Prompt Usage Types, with each additional 2,000-token increment counted separately. For example, a prompt with a total of 6,500 input and output tokens is metered as four units of the applicable Prompt Usage Type. The Flex Credit multiplier applied to each Prompt Usage Type is defined in the current Rate Card. Tokens are units of data processed by AI models. |

For more information about Flex Credits and Prompt Usage Types, see [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US) and Quick Pages Flex Credit Usage Estimator.

**Unmetered Usage**

Unmetered usage of Quick Pages is billed per user per month. Unmetered usage doesn’t consume credits. If a user on the Unmetered plan reaches the monthly limit, you can switch the user to Flex Credits by unassigning the Unmetered permission.

#### See Also

- [Assign Licenses for Quick Pages](https://help.salesforce.com/s/articleView?id=platform.quick_pages_assign_licenses.htm&release=264.0.0&type=5 "To grant access to paid plans to users who already have permission to create and edit Quick Pages, certain licenses, permission sets, and permissions are required.")
- [Report On Usage by Feature With Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature.htm&type=5&language=en_US)
- [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5&language=en_US)
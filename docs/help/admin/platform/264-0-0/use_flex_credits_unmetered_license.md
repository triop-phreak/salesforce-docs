---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb0ecd14f17048f09fcf5bee62c14f19bf5b43ca056d4e8de6ecfff0a4e972e5
title: Use Flex Credits or Unmetered Licenses in Builder Central
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/use_flex_credits_unmetered_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.use_flex_credits_unmetered_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c253081eeb6c782777cae856fa3d720c82da99774b66a0e0a210fa4906384e6
description: When your org's free daily allocation runs out, keep building with metered usage through Flex Credits or with a per-user Unmetered License.
products:
  - Platform
release: "264"
---
# Use Flex Credits or Unmetered Licenses in Builder Central

When your org's free daily allocation runs out, keep building with metered usage through Flex Credits or with a per-user Unmetered License.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

To use any of the paid plans, make sure that Einstein is enabled in your org.

From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**. Make sure that Einstein is enabled. If it isn’t, select **Turn on Einstein**. Einstein is the org-level toggle required for every AI feature. Nothing downstream works until it’s on.

## Licenses and Permissions for Usage Tiers

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:18.181818181818183%">
          <col style="width:27.27272727272727%">
          <col style="width:27.27272727272727%">
          <col style="width:27.27272727272727%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3370e98">Requirement</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3370e101">Daily free</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3370e104">Flex Credits</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3370e107">Unmetered</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e98 ">Limit</td>

            <td data-label="Daily free" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e101 ">50 requests or 1 million tokens per org per day</td>

            <td data-label="Flex Credits" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e104 ">No cap, billed to the org's Flex Credits</td>

            <td data-label="Unmetered" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e107 ">3,500 requests and 50 million tokens per user per month</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e98 ">Models</td>

            <td data-label="Daily free" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e101 ">
              <p>Opus 5.5</p>
              <p style="margin-bottom:0;">Fallback: Sonnet 5.5, Sol 6.1, Opus 5</p>
            </td>

            <td data-label="Flex Credits" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e104 ">
              <p>Opus 5.5</p>
              <p style="margin-bottom:0;">Fallback: Sonnet 5.5, Sol 6.1, Opus 5</p>
            </td>

            <td data-label="Unmetered" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e107 ">
              <p>Opus 5.5</p>
              <p style="margin-bottom:0;">Fallback: Sonnet 5.5, Sol 6.1, Opus 5</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e98 ">How the org gets it</td>

            <td data-label="Daily free" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e101 ">Included</td>

            <td data-label="Flex Credits" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e104 ">
              <p style="margin-bottom:0;">Purchase a Salesforce Foundations Entitlements SKU.</p>
            </td>

            <td data-label="Unmetered" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e107 ">Agentforce 360 Platform—Developer and Admin Tools SKU</td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e98 ">Licenses and Permission sets</td>

            <td data-label="Daily free" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e101 ">Access Builder Central permission</td>

            <td data-label="Flex Credits" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e104 ">
              <p>Agentforce Platform Developer and Admin license</p>
              <p>AND</p>
              <p>Access Builder Central permission</p>
              <p>AND</p>
              <p>Agentforce Developer and Admin Tools permission set</p>
              <p style="margin-bottom:0;">Builder Central Foundation user permission is included with the Agentforce
                Developer and Admin Tools permission set.</p>
            </td>

            <td data-label="Unmetered" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e107 ">
              <p>Everything for Flex Credits</p>
              <p>AND</p>
              <p>Agentforce 360 Platform—Developer and Admin Tools SKU</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Custom permission set that includes Unmetered Platform Developer and AI User
                license, Provide access to unmetered Agentforce Vibes and AI-powered developer and
                admin tools user permission</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e98 ">Einstein</td>

            <td data-label="Daily free" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e101 ">Not required</td>

            <td data-label="Flex Credits" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e104 ">Required</td>

            <td data-label="Unmetered" class="slds-cell-wrap" style="vertical-align:top;" headers="d3370e107 ">Required</td>

          </tr>
        </tbody>
      </table>

## Billing Models

Builder Central offers two billing models. All paid Builder Central users require Flex. Unmetered access requires Flex setup plus an additional SKU.

- Flex — users pay based on token usage via Flex Credits.
- Unmetered — users have access to a monthly allocation of requests and tokens.

To switch a user from unmetered to Flex, unassign the unmetered permission set. The user retains Flex Credit access.

## Metered Usage via Flex Credits

  
| Card | Type | Description |
| --- | --- | --- |
| Flex Credits | Prompt Usage | Usage is calculated using Prompt Usage Types. The Prompt Usage Type (Starter, Basic, Standard, or Advanced) is determined by the large language model (LLM) used. Each Prompt Usage Type includes the processing of up to 2,000 input and output tokens. Usage is counted in 2,000-token increments and rounded up. Prompts that exceed this limit are metered as multiple Prompt Usage Types, with each additional 2,000-token increment counted separately. For example, a prompt with a total of 6,500 input and output tokens is metered as four units of the applicable Prompt Usage Type. The Flex Credit multiplier applied to each Prompt Usage Type is defined in the current Rate Card. Tokens are units of data processed by AI models. |

## Before You Start

You need:

- Salesforce admin access to the org you’re configuring.
- A qualifying SKU provisioned by your Salesforce account team (see the requirements for each setup).
- The list of users who need access.
- Access Builder Central user permission enabled.
- Builder Central Foundation user permission and org permission enabled.
- Einstein enabled.

## Set Up Flex Credit Access

To set up Flex Credit access, your org must have one of these Foundation Entitlement SKUs:

- Salesforce Foundations—Entitlements—Flex Credits
- Salesforce Foundations—Entitlements—Flex Credits—OEM
- Salesforce Foundations—Entitlements—Flex Credits—VAR
- Flex—Entitlements—Agentforce 1 Edition
- Flex - Entitlements - Agentforce 1 Edition - LP
- Salesforce Foundations - Entitlements - Conversations
- Salesforce Foundations - Entitlements - Conversations - LP
- Salesforce Foundations - Entitlements - Flex Credits - LP
- Salesforce Foundations - Entitlements - Flex Credits - OEM - LP

These SKUs cost nothing extra, include Flex Credits, and you can self-provision them. If you aren’t sure which SKU your org has, contact your Salesforce account executive.

Now, complete these steps for all users:

1. Confirm That Your PSL is Provisioned
2. Assign the Permission Set

**Confirm That Your PSL is Provisioned**

Go to **Setup** | **Company Information** | **Permission Set Licenses** and verify that Agentforce Platform Developer and Admin appears in the list.

If it’s missing, your org doesn’t have a qualifying SKU yet. Contact your Salesforce account executive and ask them to provision one of the Foundation Entitlement SKUs listed earlier. There’s nothing that you can do in-product until the PSL appears.

**Assign the Permission Set**

1. In Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Select **Agentforce Developer and Admin Tools**.
3. Select **Manage Assignments****Add Assignments**.
4. Select the users who need Builder Central and confirm the assignment. The permission set license and permission set are both now assigned to the users.

Flex setup is complete. Users now have access to Builder Central, billed via Flex Credits. Stop here if Flex access is all you need.

For more information, see [Flex Credits Billable Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US).

## Add Unmetered Access

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-builder_central-264-0-0-production-enus/851609dd-d190-4c35-87fa-1996360a540d/images/icon_important.png)

Important Flex setup is a prerequisite, not an automatic billing fallback. When you exhaust the included monthly token allocation, Builder Central doesn’t automatically switch to Flex Credit billing.

To set up unmetered access, your org must have the Agentforce 360 Platform—Developer and Admin Tools SKU. Purchasing this SKU automatically provisions the Foundation Entitlement (Flex) SKU as well, so if you’re starting fresh, you can purchase only this SKU.

If you aren’t sure whether your org has this SKU, contact your Salesforce account executive.

Unmetered usage doesn't consume Flex Credits. Each licensed user switches automatically to a monthly allowance of up to 3,500 requests or 50 million tokens, whichever limit it reaches first. The allowance belongs to that user and isn't shared with the org.

Now, complete these steps for all users:

1. Confirm that Your Unmetered PSL Is Provisioned
2. Confirm the Flex Permission Set Assignment
3. Create the Custom Unmetered Permission Set
4. Add the Unmetered System Permission to the Permission Set
5. Assign the Custom Permission Set to Users

**Confirm That Your PSL is Provisioned**

Go to Setup > Company Information > Permission Set Licenses and verify that Unmetered Platform Developer and Admin AI User appears in the list.

If it’s missing, your org doesn’t have the unmetered SKU yet. Contact your Salesforce account executive and ask them to provision Agentforce 360 Platform—Developer and Admin Tools. There’s nothing that you can do in-product until the PSL appears.

**Confirm The Flex Permission Set Assignment**

If that setup is already complete, skip this step. Verify that each user still has Agentforce Developer and Admin Tools assigned from the Flex setup.

**Create the Custom Unmetered Permission Set**

1. In Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Select **New**.
3. Give the permission set a descriptive label (for example, Unmetered Builder Central).
4. Set **License** to Unmetered Platform Developer and Admin AI User.
5. **Save**.

**Add the Unmetered System Permission to the Permission Set**

1. Open the custom permission set you created.
2. Select **System Permissions**, then select **Edit**.
3. In Find Settings, enter unmetered.
4. Enable the **Provides access to unmetered Agentforce Vibes and AI-powered developer and admin tools** permission.
5. **Save**.

The permission set license and permission set are both now assigned to the users.

**Assign the Custom Permission Set to Users**

1. On the custom permission set, select **Manage Assignments** | **Add Assignments**.
2. Select the users who need unmetered access.
3. Confirm the assignment.

The permission set license and permission set are both now assigned to the users.

Unmetered setup is complete. Users can now access the included monthly token allocation. Exhausting that allocation doesn’t automatically switch usage to Flex Credits.

For information about Large Language models, see [Large Language Models Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US).

#### See Also

- [_Salesforce Help_: Flex Credits Billabe Usage Types](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US)
- [_Salesforce Help_: Unmetered Platform Developer and Admin AI User Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&language=en_US)
- [_Salesforce Help_: Large Language Model Support](https://https//help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm)
- [_Salesforce Developers_: Usage and Billing For Agentforce Vibes Consideration](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-admin-billing.html)
- [Build Every Day for Free with Builder Central](https://help.salesforce.com/s/articleView?id=platform.build_everyday_free.htm&release=264.0.0&type=5 "Builder Central is available at no additional cost to use every day without Einstein or a paid license. Your free allocation resets daily so you can build, experiment, and iterate without a spending commitment.")
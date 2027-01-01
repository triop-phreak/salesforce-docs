---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e121fe772e9a57e5d8a1fb2cf0837bb4594e53a69ae4e06acc87e45f0ff36bc
title: Build Every Day for Free with Builder Central
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/build_everyday_free.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.build_everyday_free.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 102b64bb13724c4db5cd103d59d3a09c1c0a53e5921b10211affee13211a74c4
description: Builder Central is available at no additional cost to use every day without Einstein or a paid license. Your free allocation resets daily so you can build, experiment, and iterate without a spending commitment.
products:
  - Platform
release: "264"
---
# Build Every Day for Free with Builder Central

Builder Central is available at no additional cost to use every day without Einstein or a paid license. Your free allocation resets daily so you can build, experiment, and iterate without a spending commitment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Partner Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2749e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e75 ">To turn on Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e75 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e75 ">To build apps in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e75 ">Access Builder Central</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e75 ">To assign the Access Builder Central permission to others</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e75 ">Assign Permission Sets, or Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e75 ">To use the free allocation in Builder Central</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e75 ">Access Builder Central</td>

          </tr>
        </tbody>
      </table>

## What You Get

Every org with Builder Central enabled includes a free daily allocation of 50 requests per day or 1 million tokens per day, whichever limit you reach first. The allocation resets every 24 hours.

## What Counts Against the Limit

Each chat conversation with the agent in Builder Central consumes from your org's daily request and token allocation. Both counters run simultaneously. A single request that consumes a large context window can exhaust the token limit before the request count does.

## What Happens When You Reach the Limit

When your org's daily allocation is used up, what happens next depends on the licenses assigned to you.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2749e159">If You Have</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2749e162">What Happens</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="If You Have" class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e159 ">Flex Credits</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e162 ">
              <p>Each day that the free allocation runs out, Builder Central asks you to confirm
                using your org's Flex Credits. The prompt box is unavailable until you choose.
                Your confirmation applies to all your projects in the org for the rest of that
                day.</p>
              <p>When the free allocation resets the next day, you're back on free usage, and
                Builder Central asks you to confirm again after the free allocation runs
                out.</p>
              <p style="margin-bottom:0;">The first time the free allocation runs out, Builder Central asks you to confirm
                using your org's Flex Credits. The prompt box isn't available until you choose.
                After you confirm, Flex Credits start automatically on subsequent days.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="If You Have" class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e159 ">Unmetered license</td>

            <td data-label="What Happens" class="slds-cell-wrap" style="vertical-align:top;" headers="d2749e162 ">
              <p>Builder Central switches you to your monthly unmetered allowance automatically,
                with no confirmation.</p>
              <p style="margin-bottom:0;">If you use up your monthly allowance, building pauses until free credits
                reset.</p>
            </td>

          </tr>
        </tbody>
      </table>

The prompt box doesn't show a tier icon while you're on the free allocation. A card icon shows when you're on Flex Credits, and an infinity icon shows when you're on an unmetered license. Hover over the icon to see when free credits reset. When they reset, you're back on the free allocation.

## Considerations

The free daily allocation applies per org, not per user. All users of Builder Central in the same org share the 50-request and 1-million-token pool.

#### See Also

- [Use Flex Credits or Unmetered Licenses in Builder Central](https://help.salesforce.com/s/articleView?id=platform.use_flex_credits_unmetered_license.htm&release=264.0.0&type=5 "When your org's free daily allocation runs out, keep building with metered usage through Flex Credits or with a per-user Unmetered License.")
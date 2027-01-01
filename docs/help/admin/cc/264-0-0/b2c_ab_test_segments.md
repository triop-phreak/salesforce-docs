---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5eaf614ab3c371b3a4034600e0cd118fcb1254e1ecdc8d81d4f40cb156d7e58
title: A/B Test Segments for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_ab_test_segments.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_segments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc3ae041d43ccf14db69d9d4da20fa2613e7b81850ba2dc1b69953d7775ab78c
description: A test segment is a group of A/B test participants who see a specific storefront experience in B2C Commerce. Each test has a control group that sees the unchanged storefront and up to four other test segments that see changes such as different promotions, slot content, or sorting rules.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# A/B Test Segments for B2C Commerce

A test segment is a group of A/B test participants who see a specific storefront experience in B2C Commerce. Each test has a control group that sees the unchanged storefront and up to four other test segments that see changes such as different promotions, slot content, or sorting rules.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Using B2C Commerce for A/B testing is supported only for SiteGenesis and SFRA storefronts.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Use this information when you set **Allocation** and configure test experiences in [Configure A/B Test Segments for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_an_ab_test_segment.htm&release=264.0.0&type=5 "After you create an A/B test, add test segments, set each segment's allocation, and assign the promotions, slot configurations, and sorting rules that shoppers in each segment see.").

Each A/B test can have up to five test segments, one of which is always the control group. The control group receives the same storefront experience as if the A/B test didn’t exist. Each test segment targets a portion of the total test participants.

You can distribute test segments across simultaneous A/B tests, as long as the total segments for all active tests don’t exceed 12, not counting one shared control group.

The other segments receive a modified storefront experience with one or more changes to the control group experience. These changes are only visible to a particular segment. They can be from one or more built-in Salesforce B2C Commerce A/B testing experiences, and script customizations.

- Promotions test which bargains generate the best response.
- Content slots test the effectiveness of graphics and content.
- Sorting rules look at search results to see their impact.
- Keyword search sorting rules and search preferences test how search behavior affects results.

We recommend that you test one experience with a new slot content and promotion against one with a different slot content and experience.

To decide between one test with multiple experiences per segment and separate tests, consider what you want to learn. To test independently the effect of slots versus the effect of sorting rules, run separate tests. To test the combined effect of a strategy that includes both slots and sorting rules, run a single test. With a single test, you can't tell if the results are because of the slots, the sorting rules, or a combination of both.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note

When you run A/B tests, avoid using existing promotions, slot content, and sorting rules because they’re included in the controls. Instead, create an experience to test against the controls.

## Test Group Effects on the Storefront Experience

Each A/B test group can have effects that automatically change the experience for its participants:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76223e100">Within the test...</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76223e103">Effect...</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Within the test..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76223e100 ">Include a promotion.</td>

            <td data-label="Effect..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76223e103 ">
              <p>The test makes a promotion available that is otherwise unavailable. When you
                include a promotion in a test, specify a rank. The rank you assign doesn’t change
                the rules governing the exclusivity and qualifying products of a promotion. These
                rules still apply, and can cause another promotion to take precedence over one
                included for an A/B test.</p>
              <p style="margin-bottom:0;">You can assign each promotion to only one A/B test
                segment one time. Assigned promotions run for the length of the test.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Within the test..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76223e100 ">Include a slot configuration.</td>

            <td data-label="Effect..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76223e103 ">The test makes a slot configuration available that is otherwise unavailable.
              When you include a slot configuration in a test, the system provides a rank. Assign
              each slot configuration to only one A/B test group at a time. Slot configurations
              run for the length of the test.</td>

          </tr>
          <tr class="">
            <td data-label="Within the test..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76223e100 ">Override a sorting rule.</td>

            <td data-label="Effect..." class="slds-cell-wrap" style="vertical-align:top;" headers="d76223e103 ">
              <p>Overrides the default sorting rule for a category that normally applies.
              </p>
              <p style="margin-bottom:0;">When you assign a category sorting rule to an A/B test, it replaces what you
                selected on the Sorting Rule tab on the Category page. Where B2C Commerce ignores
                a category sorting rule, it ignores the rule whether you selected it via the
                Sorting Rule tab or an A/B test. For example, if you set a sorting rule with the
                ProductSearchModel API or the Search pipelet. B2C Commerce uses that explicit rule
                and ignores the default rule, regardless of whether you set the default on the
                Category page or applied it as an effect for a test segment.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Active data tagging isn't required to use A/B testing in B2C Commerce, but it's recommended. For example, sorting rules can use active data.

## How B2C Commerce Selects Active Tests

You can create or import an unlimited number of active A/B tests, but only a limited number of them can be truly active. Business Manager selects the active tests by:

- Comparing their end dates and selecting the tests that end first
- If they have the same end dates, comparing their start dates and selecting the ones that started most recently

This determination is dynamic. If you enable or newly create a test, it can immediately take precedence over one of the others.

## Choosing Allocation Percentages

The allocation that you choose depends on the reason for the test and its configuration. A lower allocation results in a smaller sample size in that segment, which on average requires you to run the test for a longer period.

- To test conservative homepage slot content against risky or provocative content, give the risky content a low allocation. If the test generates a negative reaction, you can pull it sooner, with fewer shoppers having seen the risky content. Alternatively, run the risky content with a 50/50 allocation for a shorter test.
- To test two versions of the same slot with minor differences, such as color or font, use equal allocations, such as 50/50 or 33/33/33.

#### See Also

- [A/B Test Participants for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_participants.htm&release=264.0.0&type=5 "Customer groups and the participation expiration determine which shoppers are in an A/B test and how long each shopper stays in the same test segment. Only shoppers who allow tracking are eligible.")
- [A/B Test Rank Precedence for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_test_rank_precedence.htm&release=264.0.0&type=5 "When multiple promotions apply at the same time, B2C Commerce uses rank to decide which takes precedence. Promotions in an A/B test segment always outrank promotions outside the test. Within a test, promotions apply from lowest rank value to highest, and promotions with no rank (NONE) apply last.")
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e2c1064c24acb64601525781f46ecc7ebfd25a6b7e074a05b18d14ca378f278
title: Options to Extend Referral Marketing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_program_config_extend.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_program_config_extend.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff214a048ebd35592c48cb8d85157cdcb500f5c172319dc856e354abdcc4e069
description: Referral Marketing is prebuilt with a set of standard objects and an API to help admins and developers extend Referral Marketing.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Options to Extend Referral Marketing

Referral Marketing is prebuilt with a set of standard objects and an API to help admins and developers extend Referral Marketing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Referral Marketing</td></tr></tbody></table>

## Extend Referral Marketing with Objects

To extend Referral Marketing based on your company’s implementation requirements, use the [Referral Marketing objects and fields](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/referral_standard_objects.htm).

## Migrate Data from One Org to Another

To run referral promotions, loyalty program processes are automatically created behind the scenes. After you configure a promotion in an org, use the `[LoyaltyProgramSetup](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/meta_loyaltyprogramsetup.htm)` Metadata API to move the processes from the org to another org.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-referral_marketing-264-0-0-production-enus/1fcdb600-30a8-4eeb-a7c1-9486e9b9f569/images/icon_tip.png)

Tip Before you use the `LoyaltyPromotionSetup` Metadata API to move the processes, deactivate the promotion that the process belongs to in the source org.

#### See Also

- [_Referral Marketing Developer Guide_: Introduction to Referral Marketing](https://developer.salesforce.com/docs/atlas.en-us.referral_marketing.meta/referral_marketing/referral_intro.htm)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02fbfe9035885c100badbf049981af03b6c364ca0dabc9844c959baf555eebfb
title: Access Referral Marketing Data in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/referral_setup_mc_data_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.referral_setup_mc_data_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ce8660b379f1364abc926eb0a6e251d14b1430150949b3546a17f3bd7af1208
description: To access the data that Referral Marketing objects store, use Synchronized Data Sources in Marketing Cloud Engagement. The marketing journeys that send emails for activated promotions require data from Referral Marketing objects. Create Synchronized Data Sources for the Referral Marketing objects whose data the marketing journeys use.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Access Referral Marketing Data in Marketing Cloud Engagement

To access the data that Referral Marketing objects store, use Synchronized Data Sources in Marketing Cloud Engagement. The marketing journeys that send emails for activated promotions require data from Referral Marketing objects. Create Synchronized Data Sources for the Referral Marketing objects whose data the marketing journeys use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Marketing Cloud Engagement</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10136e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10136e54 ">To create data extensions in Marketing Cloud Engagement:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10136e54 ">Marketing Cloud Administrator role</td>

          </tr>
        </tbody>
      </table>

Create Synchronized Data Sources for these Referral Marketing objects:

- Campaign—Required if marketing managers only use campaigns to decide the target audience of promotions.
- CampaignMember—Required if marketing managers only use campaigns to decide the target audience of promotions.
- Contact
- ExtendedReward
- ExtendedRewardDefinition
- JournalType
- JournalSubType
- LoyaltyProgram
- LoyaltyProgramMember
- LoyaltyProgramMbrPromotion
- User
- Promotion
- PromotionMarketSegment—Required if marketing managers only use Data 360 segments to decide the target audience of promotions.
- PromotionStage
- PromotionStageEmailTemplate
- PromotionStageTemplate
- PromotionTemplate
- PromotionTmplExtdRewardDef
- Referral
- Segment—Required if marketing managers only use Data 360 segments to decide the target audience of promotions.
- TransactionJournal
- Voucher
- VoucherDefinition

Ensure that you include all the fields of the Referral Marketing objects in the Synchronized Data Sources.

1. [Create syncronized data sources in Contact Builder for the Referral Marketing objects](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_creating_and_interacting_with_synchronized_data_sources.htm&language=en_US).
2. After the data source is synchronized, review the synchronized data extension that’s automatically created for each data source.
    1. From the Contact Builder, click **Data Extensions**.
    2. Click **Syncronized Data Extensions**.
    3. To review the details of the data that’s stored in the data extension, open the data extension.

#### See Also

- [_Salesforce Help_: Create Synchronized Data Sources in Contact Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_cab_creating_and_interacting_with_synchronized_data_sources.htm&language=en_US)
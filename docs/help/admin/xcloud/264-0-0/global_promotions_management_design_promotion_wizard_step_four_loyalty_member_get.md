---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4ed7f8cb46cf267415772c0cda492373bcfecebe30f9fd8886eda930e595d5a
title: What Members Get Section in the Accrual Events Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_promotions_management_design_promotion_wizard_step_four_loyalty_member_get.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_member_get.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e39c8070fa59abc55e96dadc3008f33a046adb8442ea04c3fcb12e143bc5cddb
description: Select the rewards that the loyalty program members are eligible for as part of the promotion. You can offer points, vouchers, and badges as promotion rewards to the members. You can specify an expiration date and the limit for each reward.
products:
  - Loyalty Management
release: "264"
---
# What Members Get Section in the Accrual Events Promotion Template

Select the rewards that the loyalty program members are eligible for as part of the promotion. You can offer points, vouchers, and badges as promotion rewards to the members. You can specify an expiration date and the limit for each reward.

## Members Get Fixed Points

Here are a few sample business scenarios of the ways that you can offer a fixed number of points to members:

- Eligible members get 100 non-qualifying points and 50 qualifying points.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_points_fixed_one.png)
- Eligible members who are part of the Platinum tier get 100 points and eligible members of the Gold and Silver tier get 50 points.
    
    ![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_points_fixed_two.png)
- Eligible members who are part of the Platinum tier get 150 bonus points and eligible members of the Gold tier get 75 reward points. The points expire on June 30, 2026.
    
    ![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_points_fixed_three_update.png)
- Eligible members get 200 points, but can claim the reward only up to three times.
    
    ![Example 4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_points_fixed_four.png)

## Members Get Points Based on a Multiplier

Here are a few sample business scenarios of the ways that you can offer members points based on a multiplier:

- Eligible members get non-qualifying points equal to their transaction amount and qualifying points equal to double the transaction amount.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_points_multiplier_one_update.png)
- Eligible members who are part of the Platinum tier get non-qualifying points equal to three times the distance that they travel and Gold tier members get points equal to two times the distance that they travel.
    
    ![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_points_multiplier_two.png)
- Eligible members get points equal to 50 times the quantity that they purchase but the points expire on March 15, 2024.
    
    ![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_points_multiplier_three.png)
- Eligible members get points worth double the transaction amount but can claim the reward only one time.
    
    ![Example 4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_points_multiplier_four.png)

You can use only the Transaction Journal fields and its related object fields, and program process parameters as the value for the reward multiplier.

## Members Get Vouchers

Here are a few sample business scenarios of the ways that you can offer members vouchers:

- Eligible members get a discount voucher of 5% off.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_voucher_one.png)
- Eligible members who are part of the Platinum tier get a free product and Gold tier members get a discount voucher worth US$25.
    
    ![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_voucher_two.png)
- Eligible members get a free product voucher but the voucher expires on October 15, 2024.
    
    ![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_voucher_three.png)
- Eligible members get a discount voucher of 5% but can get it only up to two times.
    
    ![Example 4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_voucher_four.png)

The voucher definitions must meet these requirements:

- The voucher definitions are active between the start date and end date of the promotion.
- The effective dates of the voucher definitions are on or before the promotion start date.
- The expiration dates of the fixed date voucher definitions are on or after the end date of the promotion.

## Members Get Badges

Here are a few sample business scenarios of the ways that you can offer badges to members:

- Eligible members get the Pizza Lover badge.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_badge_one.png)
- Eligible members who are part of the Platinum tier get the Pizza Champ badge and Gold tier members get the Pizza Lover badge.
    
    ![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_badge_two.png)
- Eligible members get the Top Shopper badge but the badge expires on September 15, 2024.
    
    ![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_badge_three.png)
- Eligible members get the Social Star badge but can get the badge only up to three times.
    
    ![Example 4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_reward_badge_four.png)

The dates for the badges that you select must meet these requirements:

- The badges are active between the start date and end date of the promotion.
- The start dates of the badges are on or before the promotion start date.
- The validity end dates of fixed date badges are on or after the end date of the promotion.

## Members Get Point Rewards Based on Program Process Parameters

Eligible members earn a default of 1,000 points on qualifying purchases. Points increase to 3 times for business class ticket purchases of USD 5,000 or more, and 5 times for first class ticket purchases of USD 10,000 or more.

- Create a program process parameter of the Formula type, CustomMultiplier, with the Number data type that uses this formula:
    
    ```
    IF(
        /* Condition 1 */
        AND(
            TEXT({!TransactionJournal.BookedFareClass}) = "Business Class",
            {!TransactionJournal.TransactionAmount} >= 5000
        ),
        3,
        IF(
            /* Condition 2 */
            AND(
                TEXT({!TransactionJournal.BookedFareClass}) = "First Class",
                {!TransactionJournal.TransactionAmount} >= 10000
            ),
            5,
            /* Default */
            1
        )
    )
    ```
    
    ![An Edit Loyalty Program Process Parameter window showing the CustomMultiplier formula parameter settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/what_members_get_param1.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)
    
    Note Product IDs are org-specific. If your formulas use hardcoded product IDs, the IDs are valid only in the org where it was created. When you migrate the process parameter to another org, such as from sandbox to production, update the ID with the corresponding product's ID in the target org.
- In the What Customers Get section, select Credit Points Based on a Multiplier, and then select the parameter in the value field.
    
    ![A What Members Get section showing a Credit Points Based on a Multiplier reward, the CustomMultiplier value, and a 1,000 multiplier.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/what_members_get_points1.png)

Eligible members get points equal to 3 times the transaction amount in December and 2 times the transaction amount in all other months.

- Create a program process parameter of the Formula type, SeasonalPointsMultiplier, with the Number data type that uses this formula:
    
    ```
    IF(MONTH(DATEVALUE({!TransactionJournal.CreatedDate})) == 12, 3*{!TransactionJournal.TransactionAmount} , 2*{!TransactionJournal.TransactionAmount} )
    ```
    
    ![An Edit Loyalty Program Process Parameter window showing the SeasonalPointsMultiplier formula parameter settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/what_members_get_param2.png)
- In the What Customers Get section, select Credit Fixed Number of Points, and then select the parameter in the value field.
    
    ![A What Members Get section displaying a Credit Fixed Number of Points reward that uses the SeasonalPointsMultiplier parameter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/what_members_get_points2.png)

Members earn 1 base point per currency unit spent. Points increase by a custom multiplier when a transaction meets a partner's minimum spend and quantity:

- 2x points at Hotel A for transactions of $1,000 or more and a booking of at least 3 days.
- 3x points at Hotel B for transactions of $2,000 or more and a booking of at least 5 days.
- 8x points at Hotel C for transactions of $3,000 or more and a booking of at least 5 days.

Perform these steps:

- Create a Formula-type parameter named PartnerMultiplier with the Number data type. Use this formula:
    
    ```
    
    IF(
        AND(
            {!TransactionJournal.Partner.LoyaltyPartner.Id} = "0lP000000000001AAA",
            {!TransactionJournal.TransactionAmount} >= 1000,
            {!TransactionJournal.Quantity} >= 3
        ),
        2 * {!TransactionJournal.TransactionAmount},
        IF(
            AND(
                {!TransactionJournal.Partner.LoyaltyPartner.Id} = "0lP000000000002AAA",
                {!TransactionJournal.TransactionAmount} >= 2000,
                {!TransactionJournal.Quantity} >= 5
            ),
            3 * {!TransactionJournal.TransactionAmount},
            IF(
                AND(
                    {!TransactionJournal.Partner.LoyaltyPartner.Id} = "0lP000000000003AAA",
                    {!TransactionJournal.TransactionAmount} >= 3000,
                    {!TransactionJournal.Quantity} >= 5
                ),
                8 * {!TransactionJournal.TransactionAmount},
                /* Default */
                1 * {!TransactionJournal.TransactionAmount}
            )
        )
    )
    ```
    
    ![An Edit Loyalty Program Process Parameter window showing the PartnerMultiplier formula parameter settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/what_customers_get_param3.png)
- In the What Customers Get section, select Credit Fixed Number of Points, and then select PartnerPoints as the value.
    
    ![A What Members Get section displaying a Credit Fixed Number of Points reward that uses the PartnerMultiplier parameter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/what_customers_get_points3.png)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fe0e9c603caa3782596490732f4867e7dd0c7aba796403271310b32fe2be794
title: What Members Do Section in the Accrual Events Promotion Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/global_promotions_management_design_promotion_wizard_step_four_loyalty_member_do.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.global_promotions_management_design_promotion_wizard_step_four_loyalty_member_do.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ad207b2688b22e66e23b75f98cc496ca2ef2f0307e5839de72041763e51456d0
description: Select the granular details of the member transactions that are eligible for the promotion. You can also add custom conditions that are unique to your promotion’s requirements.
products:
  - Loyalty Management
release: "264"
---
# What Members Do Section in the Accrual Events Promotion Template

Select the granular details of the member transactions that are eligible for the promotion. You can also add custom conditions that are unique to your promotion’s requirements.

Here are a few sample business scenarios that you can configure to decide the member transactions that are eligible for the promotion:

- Members are eligible when they purchase eligible partner products worth US$50 or above.
    
    ![Example 1](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_eligibility_one.png)
- Members are eligible when they purchase at least 8 items.
    
    ![Example 2](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_eligibility_two.png)
- Members are eligible when they purchase 10 items and the transaction value is US$75 or above.
    
    ![Example 3](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_eligibility_three.png)
- Members are eligible when they purchase 10 items and use credit card as the payment method.
    
    ![Example 4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_eligibility_four.png)
- Members are eligible when they purchase items from a loyalty program partner named Ursa Major Solar.
    
    ![Example 5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_eligibility_five.png)
- Members are eligible when they purchase products that belong to an in-house brand named Vintage from Madrid.
    
    ![Example 5](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/global_promotions_management/global_promotions_management_promotion_loyalty_eligibility_six.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip To easily specify fields and values in your custom eligibility conditions, use the predefined loyalty aliases. For more information about the list of predefined loyalty aliases, see [Loyalty Program Process Aliases](https://help.salesforce.com/s/articleView?id=xcloud.predefined_loyalty_program_process_aliases.htm&type=5&language=en_US).

## Additional Rules That Use Program Process Parameters

Members are eligible if they spend at least $1,000 on weekdays or at least $500 on weekends.

- Create a Formula type parameter, DayBasedSpendTarget, with the Boolean Data type that uses this formula:
    
    ```
    OR(
        /* Weekend: Sunday (1) or Saturday (7) */
        AND(
            OR(
                WEEKDAY(DATEVALUE({!TransactionJournal.CreatedDate})) = 1,
                WEEKDAY(DATEVALUE({!TransactionJournal.CreatedDate})) = 7
            ),
            {!TransactionJournal.TransactionAmount} >= 500
        ),
        /* Weekdays: Monday (2) to Friday (6) */
        AND(
            WEEKDAY(DATEVALUE({!TransactionJournal.CreatedDate})) >= 2,
            WEEKDAY(DATEVALUE({!TransactionJournal.CreatedDate})) <= 6,
            {!TransactionJournal.TransactionAmount} >= 1000
        )
    )
    ```
    
    ![An Edit Loyalty Program Process Parameter window showing the DayBasedSpendTarget formula parameter settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/what_customer_do_param1.png)
- Set ‘Would you like to add additional rules for the promotion?’ to Yes and add a condition that checks whether the value in the parameter evaluates to true.
    
    ![A custom promotion rule section showing filter condition that checks whether the DayBasedSpendTarget parameter's value equals True.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/what_customers_do_rule1.png)

Members are eligible when the transaction amount meets or exceeds the value of a MinimumSpend process parameter.

- Create a Constant type parameter, MinimumSpend, of the Number data type.
    
    ![A New Loyalty Program Process Parameter window showing the MinimumSpend constant parameter settings and a 1,000.00 value.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/what_customers_do_param2.png)
- Set ‘Would you like to add additional rules for the promotion?’ to Yes and add a condition that checks whether the transaction amount matches or exceeds the value in the parameter.
    
    ![A custom promotion rule section showing filter condition that compares TransactionAmount from a Transaction journal and the MinimumSpend parameter.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/loyalty_management/images/what_customers_do_rule2.png)
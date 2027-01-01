---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cf3aa39ca3a65ce776fa86ff87d45a34c6cd9ea7d96c925d397d9075c56db8b4
title: Manage Pledges
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_manage_pledges.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_pledges.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77671dcfeef2ad1395c27c9c0e6525ca753fff23ff75546b2185b0b50119bac5
description: Track and manage pledges for gifts with multiple payments.
products:
  - Nonprofit
release: "264"
---
# Manage Pledges

Track and manage pledges for gifts with multiple payments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video: [Manage Multiple Payments](https://www.youtube.com/watch?v=qaoR0ZiAyiw).

- **[What is a Pledge?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_pledges.htm&release=264.0.0&type=5)**  
    In the nonprofit world, a pledge is a promise to donate a set amount of money in installments over a period of time. This article explains how to track your pledges with Opportunities and Payments.
- **[Enter a Pledge and Expected Payments](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_pledges.htm&release=264.0.0&type=5)**  
    Let's see how you can use Opportunities and Payments to set up that $400 pledge from your donor, with a total of four $100 payments scheduled every three months.
- **[Write Off One or More Scheduled Payments](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_pledges.htm&release=264.0.0&type=5)**  
    When donors pledge a certain amount and cannot keep the payment schedule, or are unable to send in one or more payments, you can write off (i.e. "cancel") the payments you're expecting so that you can keep accurate donation records.

## What is a Pledge?

In the nonprofit world, a pledge is a promise to donate a set amount of money in installments over a period of time. This article explains how to track your pledges with Opportunities and Payments.

In the nonprofit world, a pledge is a promise to donate a set amount of money in installments over a period of time. With a pledge, you know the total amount of the gift from your donor, along with their payment schedule. For example, a donor agrees to pledge a total of $400 to your organization, paid in $100 installments every 3 months.

This article explains how to track your pledges with Opportunities and Payments. This is the way to go if your organization uses accrual accounting, where all income is recorded when it's pledged rather than when it's received.

For information on tracking pledges based on other accounting methods, see [Recurring Donations versus Opportunity Payments (Legacy)](https://help.salesforce.com/s/articleView?id=sfdo.npsp_recurring_donations_vs_opp_donation_payments.htm&release=264.0.0&type=5 "The term \"Recurring Donations\" in the nonprofit world often brings to mind a donor who has committed to giving a financial gift to your organization multiple times. In the Nonprofit Success Pack, you can track this type of donation in different ways.").

## Enter a Pledge and Expected Payments

Let's see how you can use Opportunities and Payments to set up that $400 pledge from your donor, with a total of four $100 payments scheduled every three months.

1. Create an Opportunity for the total amount that the donor has pledged. In this example, $400. You can create a new Opportunity from the Opportunities tab or from a button on the Contact or Account record (recommended). When you do the latter, Salesforce automatically pre-populates the new Opportunity with related information.
2. Set the **Stage** field to **Pledged** (or any appropriate open stage).
3. Set the **Close Date** depending on your standard practices. For example, in our quarterly example, if the first donation comes in on 4/15/2019, we set the Close Date to 4/15/2019—the start of the pledge.
4. Save the Opportunity record.
5. On the new Opportunity record, click the Related tab, then scroll to the Payments section and click **Schedule Payments**.
    
    ![Schedule Payments button on the Payments related list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/multi-pymt_dontns_schedule.png)
6. In the Create a Payment Schedule section:
    - Set the **# of Payments** fields to 4 (quarterly). By default, you can schedule up to 12 payments for a single donation.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
        
        Note Depending on the needs of your organization, you can change the maximum number of payments from the NPSP Settings page (**Donations** | **Payments** | **Maximum Payments**).
    - Set the **Date of First Payment** to the starting date for your quarterly payments (the date when the first payment comes in).
    - Set the payment **Interval Number** to the amount of time between scheduled payments and the **Period** to the unit of time you want to use. For quarterly payments, the Number is 3 and the Period is Month.
    - Select Credit Card, Checks, or Cash as the default **Payment Method** depending on the mode of donation.
        
        ![Schedule Payments for this Opportunity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/multi-pymt_dontns_createpaymnts.png)
7. Click **Calculate Payments**.
    
    Salesforce creates an editable list of scheduled payments. For our quarterly donation example, the payment calculator will create 4 payments with the first payment scheduled on 4/15/2019, the second one scheduled three months later (the payment interval) on 7/15/2019, and so on. At this point, you can adjust the payment amounts and dates on the payment schedule. This is helpful, for example, when you know that the final payment will be a different amount, or if the one of the payments will come in on different date.
    
    ![Payments to be created](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/multi-pymt_dontns_paymtstobe.png)
8. Click **Create Payments**. On the Opportunity Related tab, the Payments related list shows the payment schedule.
    
    ![Payments related list](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/multi-pymt_dontns_paymtsrl.png)
9. When a payment comes in, click **Edit** from the drop-down to the right of the Payment in the list, select **Paid**, and then save your changes.
10. When the final payment comes in and the full donation amount has been paid, the Opportunity is automatically closed. Its Stage is set to the value selected in the **Opportunity Stage for When Fully Paid** field in NPSP Settings, under **Donations** | **Payments**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note Occasionally, you may receive a Payment whose amount is more than what was originally scheduled. If a Payment is marked as paid, and it pushes the total amount of Payments over the Opportunity Amount, the Opportunity will automatically be closed. According to the example above, Elise Malloy made a $400 donation that was scheduled to be paid out in four Payments. She paid the first and second as planned, and was scheduled to make her third Payment of $100 on 10/15/19 and her fourth Payment of $100 on 1/15/20. Let's say that instead, Elise pays $250 on 10/15/19. The 10/15/19 Payment will be marked as Paid and, since this Payment pushes the Opportunity Amount over the original $400 donation, the Opportunity will automatically be closed.

## Write Off One or More Scheduled Payments

When donors pledge a certain amount and cannot keep the payment schedule, or are unable to send in one or more payments, you can write off (i.e. "cancel") the payments you're expecting so that you can keep accurate donation records.

1. Search for the Opportunity that contains the payment you want to write off.
2. On the Opportunity record, click the Related tab, then click **Edit** to the right of the payment.
3. Select **Written Off**.
4. Click **Save**.

If, unfortunately, a donor discontinues their payments entirely, write off all of their scheduled future payments to keep your donation records accurate.

1. Search for the Opportunity that contains the payments you want to write off.
2. On the Related tab, scroll to the Payments related list.
3. Click ![Show more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png), then click **Write Off Payments**.
4. On the Write Off Remaining Balance page, look at the date in the Write Off Payments section. By default Salesforce shows you the current date, and will write off all remaining payments. If you want to choose a later date after which you want to write off payments, you can enter it.
5. Click **Write Off Payments**. Back on the Opportunity record, you'll see that Salesforce has automatically summed up the remaining unpaid payments and displayed them as a single unpaid write off.
6. Change the Opportunity Stage to **Posted** to close out the donation.
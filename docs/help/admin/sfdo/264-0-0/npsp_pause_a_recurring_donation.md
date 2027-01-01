---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc6bb9b80ed14d5b46cd22322c71a3486c4261bad06e3a89c7a2639ac2de6598
title: Pause a Recurring Donation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_pause_a_recurring_donation.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_pause_a_recurring_donation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 39fdac9506eb621186e52baabad1bb0f1827ec554e15c5785a0ab26fad4d154d
description: Learn how to temporarily suspend donations, and restart them, when your donor wants to stop giving for a period of time.
products:
  - Nonprofit
release: "264"
---
# Pause a Recurring Donation

Learn how to temporarily suspend donations, and restart them, when your donor wants to stop giving for a period of time.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series video about [Managing Recurring Donations.](https://www.youtube.com/watch?v=eFA6lglenyo)

With their recurring giving, your loyal donors provide your organization with a consistent source of funding. But life happens and a donor sometimes asks to temporarily suspend their giving due to travel, job loss, or unexpected expenses. To fulfill this kind of request, NPSP provides you with the ability to pause up to 12 consecutive installments in a Recurring Donation. If you need to pause a Recurring Donation for more than 12 installments, it's probably best to [Change, Close, or Delete a Recurring Donation](https://help.salesforce.com/s/articleView?id=sfdo.npsp_change_close_or_delete_recur.htm&release=264.0.0&type=5 "Learn how to update a Recurring Donation when a donor asks to change their donation amount, or their donation schedule. Also learn how to close (cancel), or delete a Recurring Donation.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If you're asked to pause a Recurring Donation for more than 12 installments, it's probably best to [close the Recurring Donation](https://help.salesforce.com/s/articleView?id=sfdo.npsp_change_close_or_delete_recur.htm&release=264.0.0&type=5 "Learn how to update a Recurring Donation when a donor asks to change their donation amount, or their donation schedule. Also learn how to close (cancel), or delete a Recurring Donation.").

Here's an example scenario: Alex is a college student who donates $75 monthly to your organization. During an accident, Alex twists his knee and tears a ligament. He doesn't have insurance so treatment is likely to be expensive, and he still needs to buy books for school. Alex realizes that he has to reduce his spending and asks you to pause his monthly donations until the beginning of the new year.

To pause a Recurring Donation:

1. Locate the Recurring Donation record.
2. Click **Pause**.
3. Select a Paused Reason. In our example, choose **Financial Difficulty**.
4. Select up to 12 consecutive installments from the list of future installments. In our example, select the September through December installments.
5. Save your changes.

![Recurring Donation Pause screen. The installments for September through December are selected here.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/rd-pause-modal.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Your administrator can adjust the Paused Reason values by editing the values in the Status Reason picklist field. Paused Reason uses the same values that are defined in Status Reason. Your administrator can also enable field history tracking for Status and Status Reason, so you can track how these fields change over time.

Now look at the Upcoming Installments for the Recurring Donation. Notice that each installment you selected is marked Paused.

![Upcoming Installments showing four Paused installments.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/paused-upcoming-installments.png)

Paused installments appear in the Upcoming Installments component, but NPSP won't create Opportunities for those installments marked paused. In our example, when you close the 8/22/2020 Opportunity, the next Opportunity NPSP creates is for the 1/22/2021 installment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note NPSP reactivates paused installments if you change the Recurring Donation schedule details such as Amount, Day of Month, or Installment Frequency. Essentially, the new schedule you've defined replaces the old one.

## Edit or Remove a Pause

As we've seen, things can quickly change in the life of a donor. Just as financial difficulty prompts donors to pause their donations, donors could also ask to resume their donations earlier than expected. When that happens, you can edit their paused Recurring Donation.

Alex has had a fast recovery from his injury, and he received financial support from a crowdfunding campaign his friends set up for him. Now, Alex is ready to resume his $75 monthly donations.

To edit a paused Recurring Donation:

1. Locate the Recurring Donation record.
2. Click **Pause**.
3. Deselect one or more installments. In our example, deselect all paused installments.
4. Save your changes.
    
    .

## Pause a Fixed-Length Recurring Donation

When you pause a fixed-length Recurring Donation (Recurring Type = Fixed), your donor suspends their giving but still intends to fulfill the original amount for the Recurring Donation after the pause is over.

For example, let's say you have a fixed-length Recurring Donation where a donor signs up to give $100 per month for six months. The total expected amount is $600. Your donor pays the first installment, then asks to pause their giving for three months.

In this example, the original installment schedule would look like this, with six consecutive installments:

![Upcoming Installments showing six consecutive installments.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/pre-paused-fixed-rd.png)

When you pause the Recurring Donation, the adjusted installment schedule would look like this:

![Upcoming Installments showing six planned installments with three paused installments in between.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/post-pause-fixed-rd.png)

In both cases, your donor fulfills the entire $600. When a donor asks to pause their Recurring Donation, it takes them longer to fulfill the original planned amount.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note If the intention is to skip a certain number of installments entirely, adjust the Number of Installments instead of pausing the Recurring Donation. Using the previous example, change Number of Planned Installments from 6 to 3. The result is that the donor would give a total of $300, instead of the original $600.
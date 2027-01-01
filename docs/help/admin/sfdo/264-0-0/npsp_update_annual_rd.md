---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8c6f796e259ae00ca0281eb030586fbccd4b37a12e2d7c467fc4c43d4d936b45
title: Update the Schedule of an Annual Recurring Donation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_update_annual_rd.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_update_annual_rd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 097d9bb1359e3098e4a7311b5ab9e44123d73369c7c42c098cd22d9e2de728e4
description: Learn how to update the schedule of an annual Recurring Donation when your donor asks to change their donation date.
products:
  - Nonprofit
release: "264"
---
# Update the Schedule of an Annual Recurring Donation

Learn how to update the schedule of an annual Recurring Donation when your donor asks to change their donation date.

The workflow for changing the schedule of an annual Recurring Donation is slightly different than for monthly Recurring Donations.

1. Change the Effective Date to the date of the following year.
2. [Remove the extra installment by pausing it](https://help.salesforce.com/s/articleView?id=sfdo.npsp_pause_a_recurring_donation.htm&release=264.0.0&type=5 "Learn how to temporarily suspend donations, and restart them, when your donor wants to stop giving for a period of time."). NPSP removes the extra installment from the schedule, updates the open Opportunity to the new donation date, and updates the Next Donation Date field.

Let's look at an example.

It's the year 2020 and you have have a Recurring Donation that recurs every October 26th. After your donor makes their annual donation, they request that you change the recurring date to November 26th for the following year.

To change the date of an annual Recurring Donation:

1. Locate the Recurring Donation you wish to update.
2. Click **Edit**.
3. Change the Effective Date to Nov 26, 2021.
4. Click **Save**.

Now look at the Upcoming Installments. Notice that there's two installments in 2021.

![Upcoming Installments component showing two installments in 2021.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/two-annual-installments.png)

This happens because the new schedule doesn't take effect until Nov 2021, so there's still an Oct 2021 installment from the old schedule. Also notice that the Next Installment Date is 10/26/2021 and there are two schedules in the Active Schedules component.

Your donor probably doesn't want to pay an annual installment in October and then again in November of the same year, so you need to remove the extra installment by pausing it.

To pause the extra installment:When you pause the extra installment, NPSP does the following:

1. Locate the Recurring Donation you wish to update.
2. Click **Pause**.
3. Select the extra installment, in this case, the 10/26/2021 installment.
4. Select a **Paused Reason**.
5. Click **Save**.

- Removes the extra installment from the schedule
- Updates the Close Date on the open installment Opportunity to 11/26/2021
- Updates the Next Installment Date to 11/26/2021
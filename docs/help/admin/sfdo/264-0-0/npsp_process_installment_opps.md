---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 372b03e46272d5320ccb75fc64583e4b4029f47258398256326bb35c53177f09
title: Process Installment Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_process_installment_opps.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_process_installment_opps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee23ecebc1b67f730018f67ce841ada1e934116b14336831df013525f6139fd0
description: Close installment Opportunities when you receive donation payments for Recurring Donations. Closing an installment Opportunity generates the next installment Opportunity.
products:
  - Nonprofit
release: "264"
---
# Process Installment Opportunities

Close installment Opportunities when you receive donation payments for Recurring Donations. Closing an installment Opportunity generates the next installment Opportunity.

- **[Close an Installment Opportunity](https://help.salesforce.com/s/articleView?id=sfdo.npsp_process_installment_opps.htm&release=264.0.0&type=5)**  
    Process installment payments with NPSP.
- **[Close an Installment Opportunity Before or After the Next Donation Date](https://help.salesforce.com/s/articleView?id=sfdo.npsp_process_installment_opps.htm&release=264.0.0&type=5)**  
    Sometimes a donor pays their monthly installment early or late. Learn how NPSP handles these scenarios.

## Close an Installment Opportunity

Process installment payments with NPSP.

Vera Reinhold is a new monthly donor and she just sent in her first check. Let's process the installment Opportunity.

1. On Vera's Recurring Donations, click the **Related** tab and find the Opportunities related list.
2. Click the Opportunity record **Vera Reinhold (1) 1/10/2020**.
    
    ![Vera Reinhold's first installment Opportunity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/related-reinhold-opp.png)
3. Click the **Closed** stage in the path bar, then click **Select Closed Stage**.
    
    ![The Opportunity Path bar](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/select-stage.png)
4. Select **Closed Won**. Your Closed Won stage might be labeled something else (such as Posted).
5. Click **Save**.

With this Opportunity closed, Vera's payment is recorded. On the Recurring Donation record, Total Paid Amount and Number of Paid Installments show that the first installment of $50 has been paid.

![The Total Paid Amount and Number of Paid Installments fields on the Recurring Donation record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/total-paid.png)

When Vera closes the open Opportunity, NPSP generates the next open Opportunity for 2/10/2020. To the right of the Recurring Donations details, you can see a list of the next twelve installments.

![The Upcoming Installment component on Vera's Recurring Donation record showing 12 future monthly installments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/upcoming-schedule.png)

Upcoming Installments is a calculated display of installment Opportunities based on the field data on the Recurring Donation. If you change field data on an installment Opportunity, those changes aren't reflected in the Upcoming Installments visualization.

## Close an Installment Opportunity Before or After the Next Donation Date

Sometimes a donor pays their monthly installment early or late. Learn how NPSP handles these scenarios.

Sometimes a donor might pay their monthly installment a little early or a little late. That's perfectly fine, of course, but there are a couple of things to consider:

- If the Close Date is within three days of the Next Donation Date, NPSP doesn't create an installment for the same month.
- If those dates are more than three days apart, NPSP generates a new installment for the same month.

This functionality exists to prevent duplicate installments.

Let's look at an example scenario.

1. Your donor's Recurring Donation has a Next Donation Date of 4/15/2020, but they send their payment on 4/12/2020.
2. When you update the installment Opportunity's Stage to Closed Won, the Close Date updates to 4/12/2020.
3. In this case, NPSP doesn't generate the next installment for 4/15/2020 because 4/12/2020 falls within three days of the Next Donation Date. Instead, the next installment is generated for 5/15/2020.

Here's another example.

1. Your donor's Recurring Donation has a Next Donation Date of 6/15/2020, but they send their payment on 6/1/2020.
2. When you update the installment Opportunity's Stage to Closed Won, the Close Date updates to 6/1/2020.
3. In this case, NPSP generates the next installment for 6/15/2020 because 6/1/2020 is more than three days from the Next Donation Date. This produces _two installment Opportunities_ for the month of June.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Your administrator can adjust the range of days that NPSP considers when an Opportunity matches the intended schedule using the Next Donation Date Match Range in **NPSP Settings** | **Recurring Donations**. We do not recommend setting a value higher than 20 days. The default value is three days.
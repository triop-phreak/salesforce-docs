---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ccb85ac49b6692dfe553e2e6efcc4729628a21a32279619f2897a8ebab07b051
title: Legacy Recurring Donations versus Opportunity Payments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_recurring_donations_vs_opp_donation_payments.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_recurring_donations_vs_opp_donation_payments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f0f1839d97945882442e7bf8891ef3ed8f72577b1b3385e758d9beb92a60756
description: The term "Recurring Donations" in the nonprofit world often brings to mind a donor who has committed to giving a financial gift to your organization multiple times. In the Nonprofit Success Pack, you can track this type of donation in different ways.
products:
  - Nonprofit
release: "264"
---
# Legacy Recurring Donations versus Opportunity Payments

The term "Recurring Donations" in the nonprofit world often brings to mind a donor who has committed to giving a financial gift to your organization multiple times. In the Nonprofit Success Pack, you can track this type of donation in different ways.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note As of April 29th, 2020, Nonprofit Success Pack offers a new version of Recurring Donations. For instructions on using this new version, see the [Enhanced Recurring Donations Upgrade Guide](https://help.salesforce.com/s/articleview?id=sfdo.npsp_enhanced_rd_upgrade_guide.htm). If you're unsure which version of Recurring Donations you're using, see [Which Version of Recurring Donations Am I Using?](https://help.salesforce.com/s/articleview?id=sfdo.npsp_which_version_of_rds_am_i_using.htm)

Should you use an NPSP Recurring Donation to track a recurring gift over time, or a standard Salesforce Opportunity with multiple payments? By asking a few questions the decision can be simple:

- **Is the donation open-ended?**
    
    If the donation is open-ended, you can't use a standard Salesforce Opportunity with multiple payments, because the number of payments on an Opportunity in the NPSP is fixed. You must use the Recurring Donation process.
    
    While standard Salesforce Opportunity Payments have a fixed end date, Open-Ended Recurring Donations, through the use of the Opportunity Forecast Months setting, do not. The **Opportunity Forecast Months** setting uses the number you specify to continuously generate new donation records.
- **Is the donation fixed-length?**
    
    If the donation is a fixed length, then does your nonprofit organization use cash or accrual accounting?
    
    - **Cash accounting** – All income and expenses are recorded when the income is received or the expenses are paid.
    - **Accrual accounting** – All income and expenses are recorded when they are incurred, not when they are received or paid. For example, you would report your income when the money is pledged—not when it's received. Likewise, you would report your expenses according to the date of the bill, not the day you pay the bill.
    
    For **cash accounting**, use a Fixed-Length Recurring Donation, which has multiple close dates corresponding to each “child” donation received. Tracking recurring donations in this way gives you a record date for each donation.
    
    For **accrual accounting**, use a standard Salesforce Opportunity, which lets you have multiple "child" payments, but which has one close date for the entire opportunity. The single close date gives you the single accounting record date you need when using accrual accounting. (See [Manage Pledges](https://help.salesforce.com/s/articleView?id=sfdo.npsp_manage_pledges.htm&release=264.0.0&type=5 "Track and manage pledges for gifts with multiple payments.") for more information.)
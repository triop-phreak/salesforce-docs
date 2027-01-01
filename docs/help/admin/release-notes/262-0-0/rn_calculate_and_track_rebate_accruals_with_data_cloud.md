---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 221ec6bdae3a37c226c74d7f33d56c8bfec004a33402ee2e4c0f52dea0181bd4
title: Manage Granular Financial Liabilities with Advanced Accruals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_calculate_and_track_rebate_accruals_with_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_calculate_and_track_rebate_accruals_with_data_cloud.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 985187e41a2758ec290dcea4a68ab077f911de3539ba84035484a8fd6a10ce08
description: Get more control over your financial reporting by tracking granular rebate accruals independently of your payout schedules. With Advanced Accruals under Rebate and Accruals Management Advanced, you gain deep visibility into financial liabilities to ensure accurate forecasting as sales occur. Use manual adjustments to maintain total fiscal control and leverage granular tracking by member and rebate type to better understand incentive spend. These high-volume calculations are powered by high-performance Data Processing Engines (DPE) on Data 360.
products:
  - Cross Cloud
release: "262"
---
# Manage Granular Financial Liabilities with Advanced Accruals

Get more control over your financial reporting by tracking granular rebate accruals independently of your payout schedules. With Advanced Accruals under Rebate and Accruals Management Advanced, you gain deep visibility into financial liabilities to ensure accurate forecasting as sales occur. Use manual adjustments to maintain total fiscal control and leverage granular tracking by member and rebate type to better understand incentive spend. These high-volume calculations are powered by high-performance Data Processing Engines (DPE) on Data 360.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions.

**Who:** This feature is available to users with the Rebate and Accruals Management Advanced permission.

**Why:** Separating accrual logic from payout schedules enables more frequent liability recognition (for example, monthly or weekly) even when payouts occur quarterly. This flexibility helps prevent financial surprises and improves P&L accuracy.

**How:** In Setup, enable the **Advanced Rebate and Accruals** preference. Configure independent accrual frequencies at the Rebate Program level and use Data 360 powered DPEs to automate accrual calculations and track them by accrual periods.
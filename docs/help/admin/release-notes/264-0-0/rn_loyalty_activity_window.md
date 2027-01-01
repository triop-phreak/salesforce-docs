---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5817827c16ba8e0f1cd43fb479cd923f5a93c11794a5002436e5ec296f4ed481
title: Give Members a Fair Activity Window to Earn Promotion Rewards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_loyalty_activity_window.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_loyalty_activity_window.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4883b38131dfa39e89a6269b6e2b15dcaa18c489f778512f9a4e7f7a2932417f
description: Marketing managers can set an activity qualification duration on enrollment-based promotions, so every member gets the same amount of time to earn rewards. Only activity that’s performed in the qualification period counts toward the promotion. Previously, all members shared the promotion's dates, so how much time a member had to complete promotion activity depended on when they enrolled.
products:
  - Cross Cloud
release: "264"
---
# Give Members a Fair Activity Window to Earn Promotion Rewards

Marketing managers can set an activity qualification duration on enrollment-based promotions, so every member gets the same amount of time to earn rewards. Only activity that’s performed in the qualification period counts toward the promotion. Previously, all members shared the promotion's dates, so how much time a member had to complete promotion activity depended on when they enrolled.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Loyalty Management - Growth or Loyalty Management - Advanced.

**Why:** When creating a promotion, marketing managers choose a specific number of days, weeks, or months, along with the promotion dates and enrollment dates. When a member enrolls before the promotion starts, the qualification duration starts on the promotion start date. When a member enrolls after the promotion starts, the duration starts on the enrollment date. The duration is shorter if the promotion ends first.

Here’s how the window works for a promotion that starts on July 1, 12:00 AM and ends on December 31, 11:59 PM, with a 30-day activity qualification duration.

- A member who enrolls on June 1, 4:00 PM has a window from July 1, 12:00 AM to July 30, 11:59 PM.
- A member who enrolls on July 15, 2:30 PM has a window from July 15, 2:30 PM to August 14, 2:30 PM.
- A member who enrolls on December 20, 9:00 AM has a window from December 20, 9:00 AM to December 31, 11:59 PM.

**How:** In the Define Promotion Eligibility step of the Quick Promotion wizard, select **Do you want members to enroll for the promotion?** Then enter values for Activity Qualification Duration and Activity Qualification Duration Unit. When members enroll in the promotion, the qualification start and end dates are stored in the promotion party usage records.

#### See Also

- [_Salesforce Help:_ Define Promotion Eligibility: Loyalty Management Considerations](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_gpm_define_promotion_eligibility.htm&language=en_US)
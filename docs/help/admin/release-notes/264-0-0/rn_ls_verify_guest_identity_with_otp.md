---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9da0cd44865018bba975382143fcd0e8dc3df8ae3987092fcd8ff272e421e88e
title: Verify Guest Identity Before Scheduling with One-Time Passwords
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_ls_verify_guest_identity_with_otp.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_ls_verify_guest_identity_with_otp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1725e72f4ef723fd2bc9331cba4ce432af113aa9b2ac541b4777b0b981c26d1e
description: Guest users can now verify their identity with one-time passwords (OTP) sent to their email before booking, rescheduling, or canceling appointments. Entering a name and email address triggers an email with an OTP to confirm their identity. This added verification protects your scheduling flows from unauthorized bookings.
products:
  - Cross Cloud
release: "264"
---
# Verify Guest Identity Before Scheduling with One-Time Passwords

Guest users can now verify their identity with one-time passwords (OTP) sent to their email before booking, rescheduling, or canceling appointments. Entering a name and email address triggers an email with an OTP to confirm their identity. This added verification protects your scheduling flows from unauthorized bookings.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Salesforce Scheduler enabled.

**How:** From Setup, in the Quick Find box, enter Scheduler and then select **Salesforce Scheduler Settings**. Turn on **Email Verification for Guest Users**.

#### See Also

- [_Salesforce Help_: Turn On Email Verification for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_turn_on_guest_email_verification.htm&type=5&language=en_US)
- [_Salesforce Help_: Set Up Scheduling for Guest Users](https://help.salesforce.com/s/articleView?id=platform.ls_set_up_guest_users.htm&type=5&language=en_US)
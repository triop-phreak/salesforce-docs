---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab5fdccbfe61b9b42f0cf401e8239a08ada95ee78d865c5a4f619e6d106da43b
title: Salesforce Spiff
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_spm_spiff.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spm_spiff.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13daea308b38377b040e05c5f79cbb42676063c125d9dfd501b6d74e814eb506
description: Discover the latest enhancements that improve your incentive compensation management experiences.
products:
  - Cross Cloud
release: "264"
---
# Salesforce Spiff

Discover the latest enhancements that improve your incentive compensation management experiences.

For Salesforce Release Notes published prior to September 1, 2026, go to [Salesforce Spiff Release Notes](https://help.salesforce.com/s/articleView?id=sales.rn_spiff.htm&language=en_US).

- **[Answer Salesforce Spiff Statement Questions with Compensation Agent](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_compensation_agent.htm&release=264.0.0&type=5)**  
    Reps get answers about their commissions without waiting on a Spiff admin. Each answer from the Spiff Compensation Agent links to the statement so reps can check the amount for themselves, and reps see only their own data. Admins spend less of each pay period answering the same questions and tracing payouts by hand, and reps get back to selling sooner.
- **[Deploy Tested Statement Layouts to Production](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_statement_config.htm&release=264.0.0&type=5)**  
    You can update a commission statement layout in a sandbox and deploy that layout to production with a change set. Reps see the tiles, columns, and payout rule details you already tested. You keep production statements unchanged until you deploy the layout you tested. Previously, statement layout changes were made directly in production.
- **[Sign In to the Correct Spiff Environment with Regional Login URLs](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_regional_login.htm&release=264.0.0&type=5)**  
    Sign in to Salesforce Spiff from the URL assigned to your company's environment. Spiff environments cover the United States, Europe, the United Kingdom, and Australia, and Salesforce Help shows you how to identify yours from your browser's address bar.
- **[Track Access and Role Changes for Salesforce Spiff Users](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_user_access_report.htm&release=264.0.0&type=5)**  
    Track when a user lost access to Salesforce Spiff and when that user's role last changed. The Users table and the user CSV file now show Access Revoked Date and Last Role Change Date. Previously, the CSV file didn't include the date that access ended. Access Revoked Date is the earlier of the deactivated date and the soft-deleted date.
- **[Reject Statement and Document Approvals and Keep the Comments](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_reject_docs.htm&release=264.0.0&type=5)**  
    When a statement or sent document isn't ready to approve, approvers can now stop the route and record why. They can also comment without rejecting. Salesforce Spiff keeps the rejected workflow and the comment thread with that approval.
- **[Enhance Salesforce Spiff Mobile App Security with Multi-Factor Authentication](https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_mobile_mfa.htm&release=264.0.0&type=5)**  
    Build your culture of trust, for your company and customers, by adding another layer of protection for users who log in to the Spiff mobile app. Multi-factor authentication (MFA) reduces the risk of unauthorized access to systems by requiring users to provide two or more verification factors. When multi-factor authentication (MFA) is turned on, after a user enters a password, the app asks for a code from an authenticator app before it opens Spiff. Previously, the mobile app didn't support MFA, so users couldn't complete sign-in when MFA was required.
- **[Check Export Availability Before You Run a Report](https://help.salesforce.com/s/articleView?id=release-notes.rn_spiff_2026_aug_18.htm&release=264.0.0&type=5)**  
    Check whether Salesforce Spiff can process an export before you run it. A status indicator at the top of the Reporting tab shows whether the commission engine or reporting pipeline is actively processing data, so you know when a UI or API export is available. Hover over the info icon next to the indicator to see when the status last refreshed.
- **[Populate Documents with Live Quota Values](https://help.salesforce.com/s/articleView?id=release-notes.rn_spiff_2026_aug_21.htm&release=264.0.0&type=5)**  
    Dynamic merge fields in Salesforce Spiff now include a rep's quota value, not just the name of their assigned quota table, so document templates always reflect current quota data without a manual spreadsheet upload.
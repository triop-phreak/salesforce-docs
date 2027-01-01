---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb2db0835e62ccaa78cda6bb6e36e591ecfb074c6f8491b6c3b173ebf70a209c
title: Sign In to the Correct Spiff Environment with Regional Login URLs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sales_spiff_regional_login.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sales_spiff_regional_login.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50276ffeda1599c42c84e830b31291df880bb57b4db91b59cdc136f2f2c86686
description: Sign in to Salesforce Spiff from the URL assigned to your company's environment. Spiff environments cover the United States, Europe, the United Kingdom, and Australia, and Salesforce Help shows you how to identify yours from your browser's address bar.
products:
  - Cross Cloud
release: "264"
---
# Sign In to the Correct Spiff Environment with Regional Login URLs

Sign in to Salesforce Spiff from the URL assigned to your company's environment. Spiff environments cover the United States, Europe, the United Kingdom, and Australia, and Salesforce Help shows you how to identify yours from your browser's address bar.

**Where:** This change applies to Salesforce Spiff.

**Why:** Salesforce Spiff uses a separate login URL for each environment. Use the URL assigned to your company's environment, not a URL based on your current location. These environments are available:

- US1 and US3 (United States): https://us1.spiff.com and https://us3.spiff.com
- EU1 (Europe): https://eu1.spiff.com
- EU2 (United Kingdom): https://eu2.spiff.com
- AP1 (Australia): https://ap1.spiff.com

**How:** To find your environment, open Spiff from your invitation email or the login URL from your Spiff administrator. In your browser's address bar, find the part of the address immediately before .spiff.com. For example, in https://us3.spiff.com, us3 identifies the US3 environment. After you complete first-time account setup, bookmark the login page for your environment and use that bookmark to sign in. Don't bookmark the account activation link or a single sign-on (SSO) redirect URL. If you don't know which URL to use, contact your Spiff administrator.

#### See Also

- [_Salesforce Help:_ Considerations for Logging in to Salesforce Spiff](https://help.salesforce.com/s/articleView?id=sales.spiff_users_passwords_and_logins.htm&language=en_US)
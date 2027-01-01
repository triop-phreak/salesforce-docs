---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f68731ffdb7d86d83da39b521439b354d63c21790fcbdaa81041289b9a67ffb
title: Prepare for Email to Become the Default Login Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_security_identity_email_login_default.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_security_identity_email_login_default.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d04501f24ac57d15256c3dfb157e7912395b04325fe843d9f95e505ff0fd8c2
description: Starting in September, email-based login becomes the default login experience for the UI of login.salesforce.com and test.salesforce.com. This update creates a unified login process and simplifies the experience for your users. While your users can still choose to log in with a username and password, prepare them for email to appear as the primary option.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Prepare for Email to Become the Default Login Experience

Starting in September, email-based login becomes the default login experience for the UI of login.salesforce.com and test.salesforce.com. This update creates a unified login process and simplifies the experience for your users. While your users can still choose to log in with a username and password, prepare them for email to appear as the primary option.

**Where:** This change applies to the UI login experience on [login.salesforce.com](https://login.salesforce.com) and [test.salesforce.com](http://test.salesforce.com). This doesn't impact the My Domain login experience.

**When:** This feature isn’t part of the initial Spring '26 release and may be included at a later date.This change rolls out gradually starting in September.

**Who:** This feature is available to users who log in through the UI of [login.salesforce.com](http://login.salesforce.com) or [test.salesforce.com](http://test.salesforce.com). The log in with email experience isn’t available for users with a shared email account or users who can’t access emails sent to their email address.

**How:** Salesforce automatically updates the login pages for [login.salesforce.com](https://login.salesforce.com) and [test.salesforce.com](http://test.salesforce.com) to the email-based login experience. To use a traditional username and password, your users click **Login with Username** on the login page. If you don’t require users to log in using My Domain, there is no option to opt out of this default experience on [login.salesforce.com](http://login.salesforce.com) or [test.salesforce.com](http://test.salesforce.com). If you have registered Passkeys, they will continue to be supported in the email and username login experiences.

#### See Also

- [_Salesforce Help_: Log In with Your Email Address](https://help.salesforce.com/s/articleView?id=xcloud.log_in_with_email.htm&language=en_US)
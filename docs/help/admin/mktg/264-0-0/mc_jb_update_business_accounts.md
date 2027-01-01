---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de9a55e5c27102db66788fe6d40f01f2058630c70a76a97fd2c3c46a35894bf0
title: Update Business Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_jb_update_business_accounts.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_jb_update_business_accounts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac5fac71dfc178debb1379099d3644f00b81ea06a1ca808c114558e26a26108a
description: Journey Builder updates business accounts using the Account activity.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Update Business Accounts

Journey Builder updates business accounts using the Account activity.

1. Drag the Account activity onto the Journey Builder canvas.
2. Click **Configure**.
3. Using the Create or Update option, follow steps 1–3 at Account. Journey Builder attempts to retrieve the Sales and Service Cloud Account ID of the Account record. It then uses the mapper under Account Management to look up the field if it isn’t found in Marketing Cloud Engagement.
4. Select an option to designate what happens if more than one account match is found. Multiple matches can occur when the external ID used on the Account record isn’t unique.
5. Select Assignment Rules if the journey observes the active assignment rule.
6. Click **Next**.

Follow the remaining steps at Account to complete the activity configuration.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cb329377d278d988e98185034b82f8d27b9ecbe35ac375f84a2ca6814ab0a28
title: Add Permissions to a Profile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-tutorial-profile.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-tutorial-profile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e82e703f8a0567f5653373a4ba493137e6a5341328c2dfb934d49fe58a3c5971
products:
  - Mobile App
---
# Add Permissions to a Profile

Create a profile that has API Enabled and Enable Chatter permissions.

1.  From Setup, enter `Profiles` in the Quick Find box, then select **Profiles**.

2.  Click **New Profile**.

3.  For Existing Profile select **Customer Community User**.

4.  For **Profile Name** type `FineApps API User`.

5.  Click **Save**.

6.  On the FineApps API User page, click **Edit**.

7.  For **Administrative Permissions** select **API Enabled** and **Enable Chatter**.

    **note:** A user who doesn’t have the Enable Chatter permission gets an insufficient privileges error immediately after successfully logging into your Experience Cloud site in Salesforce.

8.  Click **Save**.

**note:** In this tutorial we use a profile, but you can also use a permission set that includes the required permissions.

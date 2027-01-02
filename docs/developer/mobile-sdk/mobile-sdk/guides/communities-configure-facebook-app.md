---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56a93be119b9463612cf18d7a23c215cc70b32f32ba5cb0e6221043964de8470
title: Configure Your Facebook App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-configure-facebook-app.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-configure-facebook-app.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18ca8e11ca4ad36d7265ab8bef44ebd5c578cecce24b48b1bd54d7fb0947a009
products:
  - Mobile App
---
# Configure Your Facebook App

Next, you need to configure the Experience Cloud site to use your Salesforce Auth. Provider for logins.

Now that you’ve defined a Salesforce Auth. Provider, complete the authentication protocol by linking your Facebook app to your Auth. Provider. You provide the Salesforce login URL and the callback URL, which contains your Auth. Provider ID and the Auth. Provider’s URL suffix.

1.  In your Facebook app, go to **Settings**.

2.  In App Domains, enter <code>_MyDomainName_.my.salesforce.com</code>.

3.  Click **+Add Platform**.

4.  Select **Website**.

5.  For Site URL, enter your Auth. Provider’s callback URL.

6.  For **Contact Email**, enter your valid email address.

7.  In the left panel, set Status & Review to **Yes**. With this setting, all Facebook users can use their Facebook logins to create user accounts in your Experience Cloud site.

8.  Click **Save Changes**.

9.  Click **Confirm**.

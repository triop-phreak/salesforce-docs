---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b95af637d1cd4682ad5550ff0d27a12b2cd6f8fcd543e90a04b19b9b928a2fdd
title: Configure Your Experience Cloud Site
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/communities-configure-community-auth.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/communities-configure-community-auth.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35029d57d05827cb8285fe9c8039131ce436b282c84f7811da1e106127530ebb
products:
  - Mobile App
---
# Configure Your Experience Cloud Site

For the final step, configure the Experience Cloud site to use your Salesforce Auth. Provider for logins.

1.  In Setup, enter `digital experiences` in the Quick Find box, then select **All Sites**.

2.  Click **Manage** next to your site name.

3.  Click **Administration** | **Login & Registration**.

4.  Under Login, select your new Auth. Provider.

5.  Click **Save**.

You’re done! Now, when you log into your mobile app using your Experience Cloud site login URL, look for an additional button inviting you to log in using Facebook. Click the button and follow the on-screen instructions to see how the login works.

To test the external authentication setup in a browser, customize the Single Sign-On Initialization URL (from your Auth. Provider) as follows:



```html
https://MYDOMAINNAME.my.salesforce.com/services/auth/sso/ORGID/
URLSUFFIX?community=EXPERIENCECLOUDSITE_LOGIN_URL
```

For example:



```html
https://MYDOMAINNAME.my.salesforce.com/services/auth/sso/00Da0000000TPNEAA4/
FB_Community_Login?community= https://MYDOMAINNAME.my.site.com/fineapps
```

To form the Existing User Linking URL, replace `sso` with `link`:



```html
https://MYDOMAINNAME.my.salesforce.com/services/auth/link/00Da0000000ABCDEF9/
FB_Community_Login?community= https://MYDOMAINNAME.my.site.com/fineapps
```


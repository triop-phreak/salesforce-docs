---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83981fdfb6bc3b2afd905b08ca4e2f93cd233c7deafbd37d1782ce46d95d9093
title: Portal Authentication Using OAuth 2.0 and Salesforce Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/mobile-sdk/mobile-sdk/guides/oauth-portal-force-com-sites.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-sdk/guide/oauth-portal-force-com-sites.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c58449b8f112ead2aec7e9ec5bc43a25b14d58a46f244a14d91d8686cef8457
products:
  - Mobile App
---
# Portal Authentication Using OAuth 2.0 and Salesforce Sites

The Salesforce Spring '13 Release adds enhanced flexibility for portal authentication. If your app runs in a Salesforce portal, you can use OAuth 2.0 with a Salesforce site to obtain API access tokens on behalf of portal users. In this configuration you can:

- Authenticate portal users via Auth providers and SAML, rather than a SOAP API `login()` call.
- Avoid handling user credentials in your app.
- Customize the login screen provided by the Salesforce site.

Here's how to get started.

1.  Associate a Salesforce site with your portal. The site generates a unique URL for your portal. See [Associating a Portal with Salesforce Sites](https://help.salesforce.com/apex/HTViewHelpDoc?id=sites_customer_portal_setup.htm&language=en_US).

2.  Create a custom login page on the Salesforce site. See [Managing Salesforce Site Login and Registration Settings](https://help.salesforce.com/apex/HTViewHelpDoc?id=sites_login_and_registration_settings.htm&language=en_US).

3.  Use the unique URL that the site generates as the redirect domain for your users' login requests.

The OAuth 2.0 service recognizes your custom host name and redirects the user to your site login page if the user is not yet authenticated.

## Example

For example, rather than redirecting to `https://login.salesforce.com`:



```html
https://login.salesforce.com/services/oauth2/authorize? response_type=code&client_id=<your_client_id
  >& redirect_uri=<your_redirect_uri></your_redirect_uri
></your_client_id>
```

redirect to your unique Salesforce site URL, such as `https://_MyDomainName_.my.salesforce-sites.com`:



```html
https://MYDOMAINNAME.salesforce-sites.com/services/oauth2/authorize?
response_type=code&client_id=<your_client_id
  >& redirect_uri=<your_redirect_uri></your_redirect_uri
></your_client_id>
```


For more information and a demonstration video, see [OAuth for Portal Users](http://blogs.developerforce.com/developer-relations/2013/02/oauth-for-portal-users.html) on the Salesforce Platform Developer Relations Blogs page.

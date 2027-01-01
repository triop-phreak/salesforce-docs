---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cde29b0b888b3bc6355dadfe226f88d16148095c344bb90eef97904b30bc5320
title: Automatic Language Detection for Multilingual LWR Sites
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/multilingual/multilingual-lwr-automatic-language-detection.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/multilingual-lwr-automatic-language-detection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e26e3eed374803c16fdb573c140d090acab7dcb3af100c81fd5810dde35c512a
products:
  - Experiences
---

# Automatic Language Detection for Multilingual LWR Sites

When your customers access an LWR site, they see the site in the localized language that’s set in their browser settings. Automatic language detection works when you republish your LWR site and the site has a localized version.

Let’s say your LWR site has English as the default language, but it also has a French version. When guest users access the site, they see the site in their browser’s default language. When authenticated users access the site, they see the language that’s set in their user profile.

Keep these considerations in mind when using automatic language detection.

-   Automatic language detection is on by default in your org. To disable it, contact Salesforce Customer Support.
-   If the `PreferredLanguage` cookie is set for a site, the language only changes when the user changes it with the language selector, or the cookie is deleted for the site. Otherwise, the site continues to use the language specified in the cookie, even if it doedsn't match the current user's default language setting.
-   If the site doesn’t support the user profile language or the browser’s default language, users see the default site language instead.
-   If your org uses Identity Provider (IdP) initiated SSO login from one site to a different site, Automatic Language Detection doesn't work.
-   If guest or authenticated users change their language preference via the Language Selector component, the new preference is used the next time they access the site.
-   Automatic language detection only happens when a user accesses the site without the locale path prefix. For example, a user accessing `www.salesforce.com/SITEPREFIX/` is automatically redirected, but `www.salesforce.com/SITEPREFIX/fr/` goes to the French language site.

    Where `SITEPREFIX` is a variable.

-   When a user logs in to the site, the cookie locale is set immediately. Changing the user locale doesn’t change their language preference, even if the user never used the Language Selector to change the language.
-   Automatic language detection relies on a functional cookie. If functional cookies are disabled, your site can't detect or save the language preference of your user.
-   Language preferences are prioritized as follows:

    1.  Locale path prefix
    2.  Cookie locale
    3.  User Profile’s set locale
    4.  Browser locale


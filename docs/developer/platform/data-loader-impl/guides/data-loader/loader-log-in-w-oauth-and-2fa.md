---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdabd9a6177017b6cf7def12a08f8f4ca358bb0a16e8bc512574bc789db26e55
title: Log In with Hardware 2FA
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/loader-log-in-w-oauth-and-2fa.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-log-in-w-oauth-and-2fa.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9cb7c28309deb538cc96b7835448d55bb925f323869e05a1d739e28171d8f095
products:
  - Salesforce Platform
---

# Log In with Hardware 2FA

Learn how to log in to Data Loader with OAuth and hardware 2FA.

## Before You Begin

You must create a Salesforce External Client App before using OAuth and two-factor authentication (2FA). See [Create a Secure Connection with an External Client App](https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-eca-oauth-pkce.md).

To log in using OAuth and 2FA:

1.  Choose an action from Data Loader's main menu (for example, Insert, Update, Export).

2.  In the Step 1: Log In screen, select OAuth, and select your Environment.

3.  Click Log in.

4.  To complete the login process, follow the instructions in the Login from Browser window. By clicking the Link to Verification Page, you’re guided through a 2FA login sequence in your browser. You can use a hardware key, if necessary.



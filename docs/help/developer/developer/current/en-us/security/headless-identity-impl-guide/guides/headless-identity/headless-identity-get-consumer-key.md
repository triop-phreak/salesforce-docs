---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d356e3910d408d30e756265a912779b839caa858fce89246632b484209bdb74e
title: Get Your Consumer Key
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/headless-identity-impl-guide/guides/headless-identity/headless-identity-get-consumer-key.md
canonical_url: https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-get-consumer-key.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e309e7aa82b94d9e825fb362749f3e4d87113b50dc8bd96af80c7274b0239fb2
products:
  - Security
---

# Get Your Consumer Key

When you create an external client app, it generates a consumer key, also known as a client ID. This value allows Salesforce to identify your third-party app during headless identity flows. Learn how to get your consumer key so that you can use it when configuring headless flows.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

1.  If you’re not on the external client app detail page from the previous step, go to your app page.


    1.  From Setup, in the Quick Find box, enter `External`, and then select **External Client App Manager**.

    2.  Find your app and click its name. On the app detail page, click the Settings tab.

2.  Expand the OAuth Settings section and click **Consumer Key and Secret**.

    Salesforce prompts you to verify your identity with one of your registered methods. After you verify your identity, you can see your consumer key.



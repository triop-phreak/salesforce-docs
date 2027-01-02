---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ea09b26badc0d863e6324f0b9834b74b2199903080ebc1dca0ef8fdb3dadc79
title: Implement reCAPTCHA on a Web App
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/headless-identity-impl-guide/guides/headless-identity/headless-identity-recaptcha.md
canonical_url: https://developer.salesforce.com/docs/platform/headless-identity-impl-guide/guide/headless-identity-recaptcha.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 49fff122a762f7432f2cbc477b3619566f5e945e2f748affcf9ba2046286fe7e
products:
  - Security
---

# Implement reCAPTCHA on a Web App

For the Headless Registration Flow and the Headless Forgot Password Flow, you must configure at least one of two security settings on the Experience Cloud Login & Registration page. These settings add requirements to the requests that your app sends to Headless Identity APIs. You can require your app to send an access token issued to an internal integration user. Or you can require your app to send a reCAPTCHA token. For single-page apps, because you can’t keep the integration user’s access token private in the browser, we recommend that you require your app to send a reCAPTCHA token instead. Requiring reCAPTCHA helps you filter out invalid requests, such as requests from bots. To work with the Headless Identity API Postman collection, you must have a valid reCAPTCHA token.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience|
|Available in: **Enterprise**, **Unlimited**, and **Developer** Editions|

Though full-blown instructions for implementing reCAPTCHA are outside the scope of this guide, we show you where to go and what information you need. Salesforce supports reCAPTCHA v2 and reCAPTCHA v3 for Headless Identity. For this example, we use reCAPTCHA v3.

To get a reCAPTCHA token, you must set up and host reCAPTCHA on a web app. In production, you implement reCAPTCHA on your off-platform app.

For this example, if you don’t have a test web app in mind, you can create one using[ Heroku](https://www.salesforce.com/editions-pricing/heroku/)—you can try a basic account for free.

To implement reCAPTCHA, see *reCAPTCHA v3* in the reCAPTCHA Developer’s Guide at [https://developers.google.com/recaptcha/docs/v3](https://developers.google.com/recaptcha/docs/v3).

When you set up reCAPTCHA for this example, follow these guidelines.

-   For the domain, enter the URL for your web app, such as `https://www.myapp.com`.
-   For reCAPTCHA type, choose reCAPTCHA v3.
-   Note your API key pair, which you use later in this guide.
-   Ensure that you can get a reCAPTCHA token before you move on.


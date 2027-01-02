---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a4c011dc839b6281806e61df18cd641c4551b0a3b76413c02a0f50a56cb960a
title: Getting Started with the Tracking and Consent JavaScript API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/tac/tracking-and-consent-getting-started.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/tracking-and-consent-getting-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7658a7a116440e74bda9ff6fd61d8be68de2b0ebdc15681e7c8d42e6355c0246
products:
  - Marketing Cloud Account Engagement
---
# Getting Started with the Tracking and Consent JavaScript API

**important:** Before you get started, the Tracking and Consent API must be enabled on the account.

In Account Engagement:

1. Go to Settings.
2. Click **Edit**.
3. Select **Activate the Tracking & Consent JavaScript API**.

In the Account Engagement Lightning App:

1.  Select Account Engagement Settings.
2.  Click **Edit**.
3.  Select **Activate the Tracking & Consent JavaScript API**.

To get started, add Account Engagement analytics to your site. This snippet adds Account Engagement analytics to your page and records a page view when the library loads. Replace the `piDomain` with your specific account information. Add the snippet to any page you’d like to collect Account Engagement analytics on.

```javascript
<script>
    var piDomain = '<Account tracker domain hostname>'; // format of 'go.example.com'

    (function() {
        var s=document.createElement('script');s.type='text/javascript';s.async=true;s.src='//'+piDomain+'/pdt.js';
        var c=document.getElementsByTagName('script')[0];c.parentNode.insertBefore(s,c);
        window['pdt'] = window['pdt'] || function(){(window['pdt'].cq = window['pdt'].cq || []).push(arguments);};
    })();

    // Create an analytics tracker with the required information:
    // pdt('create', Account Engagement account ID + 1000, Account Engagement campaign ID + 1000, 'go.example.com');
    pdt('create', 0001, 0002, piDomain);
    pdt('sendPageView');

</script>
```

Set the `piDomain` to a verified Account Engagement tracker domain in your account. This tracker domain must be a subdomain of the tracked page. For example, adding the snippet to example.com must use a `piDomain` with the root domain of subdomain.example.com.

The Account Engagement analytics JavaScript library is loaded asynchronously and establishes an empty analytics action queue if one doesn’t exist.

```javascript
(function () {
  var s = document.createElement("script");
  s.type = "text/javascript";
  s.async = true;
  s.src = "//" + piDomain + "/pdt.js";
  var c = document.getElementsByTagName("script")[0];
  c.parentNode.insertBefore(s, c);
  window["pdt"] =
    window["pdt"] ||
    function () {
      (window["pdt"].cq = window["pdt"].cq || []).push(arguments);
    };
})();
```

Next, add some analytics actions to be processed after the library has loaded. Create an [analytics tracker](https://developer.salesforce.com/docs/marketing/pardot/guide/tracking-and-consent-functions.md#create-tracker), and send a page view to Account Engagement. When a visitor views the page, a tracked page view is sent to Account Engagement. If the page visitor is in a geo that requires consent as defined in your Account Engagement account settings and hasn’t yet opted in, the page view isn't recorded. Instead, the consent banner is shown.

```javascript
// Create an analytics tracker with the required information:
// pdt('create', Account Engagement account ID + 1000, Account Engagement campaign ID + 1000, 'go.example.com');
pdt("create", 0001, 0002, piDomain);
pdt("sendPageView");
```

Analytics actions are always processed in order after the Account Engagement analytics library has loaded. Additional actions are processed synchronously after the queue has been processed. See [Tracking and Consent Functions](https://developer.salesforce.com/docs/marketing/pardot/guide/tracking-and-consent-functions.md) for additional actions you can take with Account Engagement analytics.

---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5dabc00f00cab91b3cba3d39fb41ab3dd1fecb2c371a42a804b1450208090bf9
title: Tracking and Consent Use Cases and Examples
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/pardot/pardot/guides/tac/tracking-and-consent-use-cases.md
canonical_url: https://developer.salesforce.com/docs/marketing/pardot/guide/tracking-and-consent-use-cases.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01f6d9bbf522a33e894a6c2ba6371b7187f7f64a5de5c4475b2bc240a37e318e
products:
  - Marketing Cloud Account Engagement
---
# Tracking and Consent Use Cases and Examples

Use the Tracking and Consent API to accomplish these use cases.

## Account Engagement Analytics in Single Page Applications

A Single Page Application (SPA) loads all of its navigation resources with the initial page load. As users navigate the site, the page is updated dynamically rather than with traditional page loads. In order to capture page views in an SPA, you must send manual page views to Account Engagement to be recorded.

There are many ways to handle and route requests in SPAs. In this example, there’s a listener that waits for a visitor to click navigation elements that have the `navigation-link` class. The listener sets the tracked page title to the text of the navigation link, and then sends an analytics request to Account Engagement to record the page view.

```javascript

<!-- Embed the Account Engagement analytics library -->
<script type='text/javascript'>
var piDomain = 'go.example.com';

(function(){
    var s=document.createElement('script');s.type='text/javascript';s.async=true;s.src='//'+piDomain+'/pdt.js';
    var c=document.getElementsByTagName('script')[0];c.parentNode.insertBefore(s,c);
    window['pdt'] = window['pdt'] || function(){(window['pdt'].cq = window['pdt'].cq || []).push(arguments);};
})();

// Creating an analytics tracker requires the following:
// pdt('create', <pardot account id + 1000>, <pardot campaign id + 1000>, 'go.example.com');
pdt('create', 0001, 0002, piDomain);
</script>
<!-- End embed Account Engagement analytics -->

<!-- example menu navigation -->
<a href="/home" class="navigation-link">Home</a>
<a href="/about" class="navigation-link">About</a>
<!-- end example menu navigation -->

<!-- your page content -->

<script>
(function() {
   // Update the tracked page title and send a page view to Account Engagement
   function trackView(pageTitle) {
        pdt('set', 'title', pageTitle);
        pdt('sendPageView');
   }

   // Add event listeners for clicks on navigation links
   // Clicks on these links will send page views to Account Engagement
   let navLinks = document.getElementsByClassName('navigation-link');
   for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].addEventListener('click', trackView(navLinks[i].text), false);
   }
})();
</script>

```

## Syncing Account Engagement Opt in with Third-Party Consent Management

If you’re using a third-party consent manager you can sync Account Engagement’s opt in status to match by using the `setOptIn` analytics action.

```javascript
<script type='text/javascript'>
var piDomain = 'go.example.com';

(function(){
    var s=document.createElement('script');s.type='text/javascript';s.async=true;s.src='//'+piDomain+'/pdt.js';
    var c=document.getElementsByTagName('script')[0];c.parentNode.insertBefore(s,c);
    window['pdt'] = window['pdt'] || function(){(window['pdt'].cq = window['pdt'].cq || []).push(arguments);};
})();

// Creating an analytics tracker requires the following:
// pdt('create', <pardot account id + 1000>, <pardot campaign id + 1000>, 'go.example.com');
pdt('create', 0001, 0002, piDomain);
</script>

<script>
// An example site function that returns the visitor opt in preference
// from a third party cosent manager getConsentStatus();
let thirdPartyConsentStatus = getConsentStatus();

// Update Account Engagement analytics opt in status to match
pdt('setOptIn', thirdPartyConsentStatus);
</script>
```

## Redisplay the Account Engagement Consent Banner

Cookie consent laws and regulations vary by region. The Tracking & Consent Javascript API can help ensure that you’re always compliant, while also respecting the privacy of visitors interacting with your content. The consent banner is loaded with HTML from your account’s tracking opt-in preferences. You can display the banner when necessary.

```javascript
<!-- Embed the Account Engagement analytics library -->
<script type='text/javascript'>
var piDomain = 'go.example.com';

(function(){
    var s=document.createElement('script');s.type='text/javascript';s.async=true;s.src='//'+piDomain+'/pdt.js';
    var c=document.getElementsByTagName('script')[0];c.parentNode.insertBefore(s,c);
    window['pdt'] = window['pdt'] || function(){(window['pdt'].cq = window['pdt'].cq || []).push(arguments);};
})();

// Creating an analytics tracker requires the following:
// pdt('create', <pardot account id + 1000>, <pardot campaign id + 1000>, 'go.example.com');
pdt('create', 0001, 0002, piDomain);
</script>
```

A call to `showConsentBanner` from the Tracking & Consent JavaScript API resurfaces the consent banner, letting website visitors change their consent preferences. You can use buttons or links on your website to let users reopen the banner.

```javascript
<button type="button" id="show_banner_button" onClick="pdt(\'showConsentBanner\')">
  Show Cookie Consent Settings
</button>
```

Calling `hideConsentBanner` hides the Consent banner element.

```javascript
<button type="button" id="hide_banner_button" onClick="pdt(\'hideConsentBanner\', null)">
  Hide Cookie Consent Settings
</button>
```

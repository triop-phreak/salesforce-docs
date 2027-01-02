---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba29d3a5f2488a8354ab3600ad9389a0501083d2292e67176c736b85d081ac3c
title: "Examples: Use Google Analytics in LWR Sites"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lwr-node/exp-cloud-lwr/guides/exp-cloud-lwr/advanced-customizations/advanced-use-google-analytics.md
canonical_url: https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/advanced-use-google-analytics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0776ecdb20ece1f245055043748d359618aa05423d8b0d0c71acbcc60ca5efae
products:
  - Experiences
---

# Examples: Use Google Analytics in LWR Sites

Discover how visitors engage with your LWR site by using Google Analytics to track their interactions. These real-world examples use the `<x-oasis-script>` privileged script tag. This tag allows Google Analytics to interact with elements within the shadow DOM and attach event handlers such as click events or form submissions.

In each example, you add the provided code sample to the head markup. To access the head markup in your LWR site, in Experience Builder click **Settings** | **Advanced** | **Edit Head Markup**.

![Head markup showing x-oasis-script tags](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_head_markup.png)

Because you’re adding Google Analytics as a third-party library, switch to Relaxed CSP in Experience Builder in **Settings** | **Security & Privacy**. Also add the URL for your Google Analytics script to the Trusted Sites for Scripts list on this page.

![Security & Privacy page in Experience Builder settings](https://developer.salesforce.com/media/exp-cloud-lwr/lwr_settings_security_and_privacy.png)

**note:** Each sample includes the same `<script>` tag that adds an entry to the browser stack to facilitate event tracking on pages in an LWR site, which is a single-page application.

Each sample also loads the Google Analytics JavaScript library using this code, where `{id}` represents the Google Analytics ID: `<x-oasis-script async src=“https://www.googletagmanager.com/gtag/js?{id}”></x-oasis-script>`.

## Example 1: Track Page Views

This example tracks when a user views a page in an LWR site. In the sample code, the `pushstate` event is fired when a visitor lands on a site page. The event listener on the window passes the event to Google Analytics along with the page URL.

[View the Sample Code](https://github.com/salesforce-experiencecloud/privileged-script-third-party-libraries/blob/master/googleAnalytics/trackPageViews.html)

## Example 2: Track Click Events

In this scenario, a page in the LWR site contains a button called Submit and a link called Download. Google Analytics can track when a customer clicks the button or the link.

In the sample code, the `buttonAndLinkClick` function uses the `.button_class` class to listen for a click event on the Submit button. The function also uses `.download_link` to listen for a click event on the Download link. When either event is fired, the event listeners on the button and link pass the event details to Google Analytics under the `link_button_click` event category.

[View the Sample Code](https://github.com/salesforce-experiencecloud/privileged-script-third-party-libraries/blob/master/googleAnalytics/trackButtonAndLinkClicks.html)

## Example 3: Track Form Input and Submissions

In this scenario, a page in the LWR site contains a form called Subscribe, and within the form, a button called Submit. Google Analytics can track when a user enters information in the form or clicks Submit.

In the sample code, the `formClick` function uses the `.subscription_form_class` class to listen for a change event on the form input fields and a click event on the Submit button. When either event is fired, the event listener on the form passes the event details to Google Analytics under the `input_change` event category or the `form_submit_success` event category.

[View the Sample Code](https://github.com/salesforce-experiencecloud/privileged-script-third-party-libraries/blob/master/googleAnalytics/trackFormInputsAndSubmissions.html)

## Example 4: Track Outbound Link Clicks

In this scenario, a page in the LWR site contains links that redirect users to external websites. Google Analytics can track when a user clicks any of these outbound links.

In the sample code, the `trackOutboundLinks` function uses the `.outbound` class to listen for a click event on an external link. When a click event is fired, the event listener on the link passes the event details—including the external redirect link—to Google Analytics under the `outbound` event category.

[View the Sample Code](https://github.com/salesforce-experiencecloud/privileged-script-third-party-libraries/blob/master/googleAnalytics/trackOutgoingLinks.html)

## Example 5: Track Visit Duration

In this scenario, Google Analytics tracks how long a user stays on a page on the LWR site.

In the sample code, the `beforeunload` event listens for a page refresh or page unload. The `window.performance` attribute from the global window object measures the time since the user landed on the page. When the `beforeunload` event is fired, the event listener on the window passes the event details to Google Analytics, including the duration of the user’s stay on the page.

[View the Sample Code](https://github.com/salesforce-experiencecloud/privileged-script-third-party-libraries/blob/master/googleAnalytics/trackUserStayDuration.html)

**See Also**  


-   [*Google Help:* Analytics Help](https://support.google.com/analytics/?hl=en#topic=10737980)


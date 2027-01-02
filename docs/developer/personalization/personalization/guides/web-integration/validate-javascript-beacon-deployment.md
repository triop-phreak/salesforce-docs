---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 879ef022478eb9bc506609263b5bca1aca625e43803d10e86bfeb808a9da87fc
title: Validate JavaScript Beacon Deployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/personalization/personalization/guides/web-integration/validate-javascript-beacon-deployment.md
canonical_url: https://developer.salesforce.com/docs/marketing/personalization/guide/validate-javascript-beacon-deployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5a6ec1acc8a6aeeb6ffbd252af0e8d641f84ee86886363751473030e555e56f
products:
  - Salesforce Personalization
---
# Validate JavaScript Beacon Deployment

Marketing Cloud Personalization supports web channel campaigns by integrating with websites using a [JavaScript web beacon](https://developer.salesforce.com/docs/marketing/personalization/web-integration.md#web-sdk-javascript-beacon) that provides access to the Personalization module of the [Salesforce Interactions SDK](https://developer.salesforce.com/docs/marketing/personalization/web-integration.md#interaction-studio-web-sdk). Website pages that do not contain the beacon do not have behavioral tracking or personalization capabilities. This article describes steps you can take to validate the [JavaScript beacon's](https://developer.salesforce.com/docs/marketing/personalization/web-integration.md)) presence on the desired website pages.

**note:** - A configured [Sitemap](https://developer.salesforce.com/docs/marketing/personalization/guide/personalization-sitemap.md) is **not** required to validate the JavaScript beacon deployment.
- Personalization does not support multiple beacons on a page.

---

## Beacon Deployment Validation Steps

1. Check the integration type intended for your Personalization web integration. For guidance on Personalization integration types, see [Plan a Web Integration](https://developer.salesforce.com/docs/marketing/personalization/guide/web-integration-planning.md) and [Synchronous or Asynchronous Integration](https://developer.salesforce.com/docs/marketing/personalization/guide/web-integration-considerations.md#synchronous-or-asynchronous-integration).
2. Confirm that the JavaScript beacon script tag is present in the HTML of the desired website pages. If the JavaScript beacon is present, the website's HTML contains `script` tags as shown in the following example.

   - Synchronous

     ```html
     <script
       type="text/javascript"
       src="//cdn.evgnet.com/beacon/myaccount/mydataset/scripts/evergage.min.js"
     ></script>
     ```

   - Asynchronous

     ```html
     <script type="text/javascript">
       var _aaq = window._aaq || (window._aaq = []);

       (function () {
         var d = document,
           g = d.createElement("script"),
           s = d.getElementsByTagName("script")[0];
         g.type = "text/javascript";
         g.async = true;
         g.src =
           document.location.protocol +
           "//cdn.evgnet.com/beacon/myaccount/mydataset/scripts/evergage.min.js";
         s.parentNode.insertBefore(g, s);
       })();
     </script>
     ```

3. Open the Chrome DevTools **Console** panel and ensure that the `window.SalesforceInteractions` object is defined. If you're using the `Evergage` SDK namespace, ensure that the `window.Evergage` object is defined.

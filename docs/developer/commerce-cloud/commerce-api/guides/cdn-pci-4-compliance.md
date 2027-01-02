---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf9af15d42ce11cbead372578dccd071059f1b74194b0b0b7ec2108e05ccccff
title: eCDN PCI 4.0 Compliance Tools
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/commerce-api/guides/cdn-pci-4-compliance.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-pci-4-compliance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: caa1349795b2756c2633e856de1d9937af747779e835348a66c2053fe3862b43
products:
  - B2C Commerce
---
# eCDN PCI 4.0 Compliance Tools

The eCDN PCI tools leverage Cloudflare Page Shield to help you meet the latest PCI 4.0 requirements. Page Shield provides tools for monitoring and addressing specific client-side security requirements outlined in the PCI DSS v4.0 standards.

While eCDN significantly assists with compliance, you must continue to manage your PCI certification process and make sure that you are following all applicable requirements. Configure the PCI Page Shield policies to meet your specific needs.

## Page Shield Overview

Page Shield manages scripts loaded by website visitors and triggers alert notifications for security teams when resource changes occur or are flagged as malicious.

Enabling Page Shield:

- Adds a [Content Security Policy (CSP) deployed with a report-only directive](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-supported-csp-directives.md) to collect information from the browser. This allows eCDN to provide you with a list of all scripts running on your application and the connections they make to third-party endpoints.
- Captures detected scripts for your storefront hostnames, respectively, including infrequent and inactive ones.

Since Page Shield monitoring is based on sampling, there may be a small delay between deploying a script and having this data available in the results.

### Page Shield Detection

Page Shield implements different mechanisms to determine if a script, or a connection made by a script, is malicious. These mechanisms include:

- Malicious script detection: Page Shield downloads the script file and runs it through a classifier. The classifier is a machine learning (ML) model that can detect malicious operations patterns, such as Magecart-type attacks. Page Shield also provides individual scores from 1 to 99 for different malicious code detections. The score threshold for considering a script as malicious is currently set to 10. If the script classification score is below 10, use the Page Shield [getPageShieldScripts](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getPageShieldScripts) endpoint to retrieve the list of malicious scripts.
- Malicious URL checks: Page Shield searches threat intelligence feeds for the URLs of your JavaScript dependencies to determine if any of those scripts should be categorized as malicious. We do not alert on the malicious URL checks as it not required for PCI compliance.
- Malicious domain checks: Page Shield searches threat feeds for the domains of your client-side JavaScript dependencies to determine if any of those scripts are being served from a known malicious domain. A domain previously reported as malicious can later be reported as non-malicious if, after further analysis, the domain is deemed safe. Page Shield also checks the target domains of connections made by scripts in your domain's pages, following the same approach described for scripts. We do not alert on the malicious URL checks as it not required for PCI compliance

Threat feed updates trigger new checks for previously detected scripts or connections, which means that the Page Shield monitoring always reflects the latest categorization.

### Page Shield Alerts and Notifications

Configure alerts for:

- New resources alerts. Receive a notification when new resources are displayed in your storefront requests.
- Code change alerts. Receive a notification when JavaScript dependencies change in the pages of your storefront requests.
- Malicious script alerts. Receive a notification when Cloudflare detects JavaScript code classified as malicious in a storefront request.

**note:** Malicious URL and malicious domain alerts are not included in the alerting and notification via Webhooks because these alerts are not part of the PCI 4.0 requirements.

### Page Shield Policies

Policies use Content Security Policy (CSP) directives to define the resources that are allowed on your applications. Policies can log violations and also enforce an allowlist of resources, effectively blocking resources not included in the policies. According to this model, you define what is allowed and reject everything else. This approach helps you reduce the attack surface for unwanted third-party scripts in your application. To set up a Page Shield policy in Business Manager, see [Configure a Page Shield Policy for the eCDN](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_eCDN_page_shield_policy.htm) in _Salesforce Help_.

#### Page Shield Policy Actions

Each Page Shield policy performs one of the following actions:

- `Log`: Page Shield logs any resources not covered by the policy, without blocking any resources. Use the `Log` action to validate a new policy before deploying it. Resources not covered by the policy are reported as policy violations.
- `Allow`: Page Shield blocks any resources not explicitly allowed by the policy. Switch to the `Allow` action after you validate a new policy using the `Log` action, so that your policy does not block essential application resources and impact your application's end users. Policies with the `Allow` action log policy violations for any blocked resources.

**note:** `Allow` is an allowlist, not a blocklist. An incomplete policy blocks every script and resource that it doesn't list, and it can stop your storefront from loading. Page Shield can't block a single script or hostname. To stop one script from loading, remove it from your page code or tag manager. Start with `Log`. Before you switch to `Allow`, complete the checklist in [Configure a Page Shield Policy for an eCDN Zone](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_eCDN_page_shield_policy.htm) in _Salesforce Help_.

#### Page Shield Policy Alerts

You receive an alert when:

- A policy is created for the zone using the `Allow` action.
- A new or a changed script or resource is listed in the allowed policy sources.
- Page Shield notification is correctly set up for alerts.

You do not receive an alert when:

- No configured policies exist in the zone.
- A policy is configured with the `Log` action.
- A policy is disabled.

#### Page Shield Policy Reporting

To obtain policy violation information:

- [Create a Logpush job for your AWS S3 bucket](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-logpush.html).
  - Logpush jobs only retrieve violation logs.
- [Access policy violation logs in Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-access-violation-logs.md)
  - The Log Center contains both audit logs and violation logs.

**note:** Audit events for policy additions or modifications are only available in the Log Center.

## Set Up Page Shield for PCI 4.0 Compliance

### Step 1. Set Up Script Monitoring

Use Page Shield script monitoring to:

- Keep track of JavaScript across all pages, including payment-related pages.
- Use filters to focus on specific parts of your website, vendors, or dependencies.
- Identify and fix script-related issues that could impact website security.
- Keep track of all third-party scripts on your website and make sure that they are compliant with your policies.
- Troubleshoot script-related errors and exceptions.

To set up script monitoring in pages requiring PCI compliance:

Call the CDN Zones API [Get page shield scripts](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getPageShieldScripts) endpoint to retrieve the list of scripts and inventory dependencies.

- Specify a `limit` parameter value that does not exceed 200.
- Use different query parameters, for example: `pageUrl`, `prioritizeMalicious`, `status`, and `urls`, to focus on scripts that are running on the pages of interest.
- The results are paginated. View the pagination-related parameters in the response header.

```sh
curl "https://{shortCode}.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/f_ecom_bcxj_prd/zones/{zoneId}/page-shield/scripts?excludeCdnCgi=true&orderBy=last_seen_at&direction=desc&offset=0&limit=3" --request 'GET' \
--header 'Authorization: Bearer <access_token>' \
--header 'Content-Type: application/json'
```

The following video shows examples of how to retrieve detected scripts:


#### Script Monitoring Best Practices

- Use filters to focus on the most important scripts on your website, for example: payment- and cart-related pages.
- Set up alerts to notify you of script-related issues. For details, see [Set Up Notifications and View Violation Logs](#step-3-set-up-notifications-and-view-violation-logs).
- Regularly review monitoring data to identify trends or patterns.
- Work with your development team to fix identified script-related issues.

### Step 2. Define Authorization Policies

Use Page Shield authorization policies to:

- Enhance compliance with security standards.
- Set appropriate Content Security Policy (CSP) headers, which control the scripts that are allowed to execute on your pages.
- Improve security by blocking unauthorized scripts.
- Reduce the risk of malicious code execution.

To authorize scripts using policies:

1. Identify the scripts that are required for the payments page. Using this information, create a Page Shield policy targeting a particular set of pages. Create the policy with the `Log` action first. `Log` blocks nothing and reports what an `Allow` policy would block. For example:

   ```bash
   curl "https://{shortCode}.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/f_ecom_bcxj_prd/zones/{zoneId}/page-shield/policies" \
     --request POST \
     --header 'Authorization: Bearer <access_token>' \
     --header 'Content-Type: application/json' \
     --data-binary @- <<'JSON'
   {
     "action": "log",
     "description": "Policy for payment page",
     "enabled": true,
     "expression": "ends_with(http.request.uri.path, \"/payments\")",
     "value": "script-src 'self' *.stripe.com *.klarna.com"
   }
   JSON
   ```

   The `id` in the create response is the `{policyId}` for the update request. `ends_with(http.request.uri.path, "/payments")` matches every path that ends with `/payments`, which is broader than an exact path match.

   Don't quote host sources. `'none'` is ignored when other sources are present, so don't combine `'none'` with hostnames. `*.stripe.com` doesn't match `stripe.com`, and `*.klarna.com` doesn't match `klarna.com`. Stripe and Klarna usually also need `frame-src` and `connect-src` entries. See [page shield directives](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-supported-csp-directives.md).

2. After you validate the policy, switch it to `Allow`. `Allow` blocks every resource on the matching pages that the policy doesn't list. Use [Update Page Shield policy](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=updatePageShieldPolicy):

   ```bash
   curl "https://{shortCode}.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/f_ecom_bcxj_prd/zones/{zoneId}/page-shield/policies/{policyId}" \
     --request PUT \
     --header 'Authorization: Bearer <access_token>' \
     --header 'Content-Type: application/json' \
     --data-binary @- <<'JSON'
   {
     "action": "allow",
     "enabled": true
   }
   JSON
   ```

   To roll back, send the same request with `"action": "log"`. Continue monitoring, add the missing scripts to the policy, and then switch to `Allow` again. To stop the policy instead, send the same request with `"enabled": false`.

3. Refer to [eCDN Rule Expression Fields](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-rule-expression-fields.md) and [page shield directives](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-supported-csp-directives.md) to effectively target specific pages and scripts.

   **note:** The fields in [eCDN Rule Expression Fields](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-rule-expression-fields.md) apply to custom rules and rate limiting rules. Page Shield expressions aren't restricted to that list. Expressions are passed directly to Cloudflare without allowlist validation, so Cloudflare-supported fields that aren't shown there can also be valid. For Page Shield, that table is a reference, not an exhaustive list. Page Shield expression fields also differ from the [Page Shield log event fields](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-zones-logpush-log-field.md#page-shield-log-event-fields).

The following videos show examples of how to set up Page Shield script monitoring:





### Step 3. Set Up Notifications and View Violation Logs

#### Set Up Notifications

To set up Page Shield notifications, set up a webhook endpoint to receive new or modified script notifications from Cloudflare. You can get the zone names by using the CDN API [getZonesInfo](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getZonesInfo) endpoint. For example:

```sh
curl "https://{shortCode}.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/{organizationId}/page-shield/notifications" \
  --request POST \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <token>" \
--data '{ "webhookUrl": "https://my.webhook.url/pageshield-notification", "secret": "<my_secret>",
          "zones": [ "mystorefront.com", "prd-abcd-my-proxy-zone-storefront-com.cc-ecdn.net" ] }'
```

To delete a webhook:

```sh
curl "https://{shortCode}.api.commercecloud.salesforce.com/cdn/zones/v1/organizations/{organizationId}/page-shield/notifications/{webhookId}" \
  --request DELETE \
  --header "Content-Type: application/json" \
  --header "Authorization: Bearer <token>"
```

#### View Violation Logs

[Access available violation logs in the Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-access-violation-logs.md) or by setting up a [eCDN Logpush job](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-logpush.html) to stream the violations to your S3 bucket.

**note:** Page Shield policy violation logs are generated when events are received rather than when they occur in the browser. The Firefox browser sends CSP events in real time.

The following video shows examples of how to configure an alert, Slack integration, and how to manage alerts by zones:


## eCDN Zones Page Script API Endpoints

### Get Scripts Identified by Page Shield

- [Get Page Shield scripts](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getPageShieldScripts) - Get all scripts matching the specified query parameters. Results are paginated and the script you are interested in might not be in this result. Use the response header pagination information to modify the offsets and scan through different pages. You can use the query parameters to focus on scripts that are meaningful to your payments pages.
- [Get Page Shield script](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getPageShieldScript) - Get details of a particular script specified by a script ID.

### Configure Page Shield Policies

- [Get Page Shield policies](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getPageShieldPolicies) - Get all Page Shield policies set for a particular zone.
- [Create Page Shield policy](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=createPageShieldPolicy) - Create a Page Shield policy for a zone. While creating the Page Shield policies, you can [reference expression fields](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-rule-expression-fields.md#fields). Page Shield doesn't limit expressions to that list. The directives that are set are captured in the values field of the policy. The [list of allowed directives](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-supported-csp-directives.md) and sample usage are captured here.
- [Get Page Shield policy](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getPageShieldPolicy) - Get the specified Page Shield policy for a zone.
- [Update Page Shield policy](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=updatePageShieldPolicy) - Update the specified Page Shield policy for a zone.
- [Delete Page Shield policy](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=deletePageShieldPolicy) - Delete the specified Page Shield policy for a zone.

### Configure Page Shield Alerts and Notifications

- [Get Page Shield notification](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getPageShieldNotification) - Get a Page Shield alert notifications.
- [Put Page Shield notification](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=putPageShieldNotification) - Update or Create a Page Shield alert notifications.
- [Delete Page Shield notification](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=deletePageShieldNotification) - Delete a Page Shield alert notification.

### Configure Logpush for Consuming Policy Violation Logs

- [eCDN Logpush](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-logpush.html) has the job type [Create a logpush job](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=createLogpushJob) for Page Shield, which streams policy violations to a your S3 bucket. [Access both violation logs and audit logs in the Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-access-violation-logs.md).

## Requirement 6.4.3 Compliance Summary

| Defined Requirement                                                                                                     | Meeting Defined Requirements                                                                                                                                                                                                                                                                                                             | Related Resources                                                                                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A method is implemented to confirm that each script is authorized.                                                      | Deploy policies on payment pages, based on monitored data suggestions, and/or hashes of inline scripts and thirdparty scripts.<br><br>Create allow policies to define selected JavaScript to run on the payment pages and deny-by-default any JavaScript not explicitly allowed.                                                         | <ul><li>[Create Page Shield policy](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=createPageShieldPolicy)</li><li>[Update Page Shield policy](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=updatePageShieldPolicy)</li></ul> |
| A method is implemented to assure the integrity of each script.                                                         | Configuring hash-based policies/directives provides a more effective way for validating script integrity.<br><br>Reviewing alerts and violation reports based on hashes of inline and third-party scripts.<br><br>Malicious resource detection is enabled for the your storefront zone and set up an alert for malicious code detection. | <ul><li>[Post Page Shield notification](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=postPageShieldNotification)</li></ul>                                                                                                                                       |
| An inventory of all scripts is maintained with written business or technical justification as to why each is necessary. | Get the list of scripts observed in the page using CDN-API and capture the response. You can get the list of scripts through CDN-API periodically and maintain the inventory on your end. The merchant is responsible for script inventory maintenance.                                                                                  | <ul><li>[Get Page Shield scripts](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getPageShieldScripts)</li></ul>                                                                                                                                                   |

## Requirement 11.6.1 Compliance Summary

| Defined Requirement                                                                                                                                                                                                                                                          | Guideline on how requirements can be met                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Related resources                                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| To alert personnel to unauthorized modification (including indicators of compromise, changes, additions, and deletions) to the HTTP headers and the contents of payment pages as received by the consumer browser.                                                           | Using Page Shield notifications for change code alerts, new resource alerts and new malicious script alerts, identify and be notified of new scripts/resources that are being loaded to the shopper's browser or are considered malicious. You are responsible for configuring these alerts.<br><br>Also monitor the new resources and code changes by configuring Page Shield notifications and policies/ policy violations.<br><br>Violated resources are blocked by the policy and get reported back in real-time for further review through the dashboard. Use Logpush to send these violation logs to your S3 buckets or view them in the Log Center. Allowed resources are constantly being checked by Cloudflare for changes and malicious behaviors. Configure these alerts through CDN-API highlighted on the right. | <ul><li>[Set Up Page Shield notification](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=putPageShieldNotification)</li><li>[Access policy violations logs in Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-access-violation-logs.md)</li></ul> |
| The mechanism functions are performed as follows: <ul><li>At least once every seven days OR </li><li>Periodically (at the frequency defined in the entity’s targeted risk analysis, which is performed according to all elements specified in Requirement 12.3.1).</li></ul> | Violation reports of deployed Policy can be viewed in Logcenter or can be obtained by configuring a logpush job to get in your S3 bucket.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     | <ul><li>[Create a Logpush job for your AWS S3 bucket.](https://developer.salesforce.com/docs/commerce/commerce-api/guide/cdn-zones-logpush.html)</li><li>[Access policy violation logs in Log Center](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-access-violation-logs.md)</li></ul>        |

## Page Shield Limitations

- A maximum of 5 policies is allowed for a particular zone, including policies that use the Log action. A Log policy doesn't block resources. If more than one Allow policy matches a page, a script loads only if every matching policy allows it. This is sufficient to configure your policies for PCI compliance.
- A maximum of 5 notifications is allowed for a particular realm.
- [Get page shield scripts](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getPageShieldScripts) retrieves a maximum of 200 scripts at a time. Use the offset query parameter to view additional results, and use other query parameters to limit the scope search to specific payment paths.
- Log Center logs are retained for 14 days.
- Page Shield monitoring is based on sampling. There might be a small delay between deploying a script and displaying it in the scripts/logs. It is also dependent on browser behavior for script and violation reporting.

## Best Practices with Content Security Policy (CSP)

Make sure that anything in `/cdn-cgi/challenge-platform/` is allowed. Your CSP should allow scripts served from your origin domain (`script-src self`).

If your CSP uses a nonce for script tags, Cloudflare adds these nonces to the scripts it injects by parsing your CSP response header.
If your CSP does not use nonce for script tags and JavaScript Detection is enabled, you might see a console error such as `Refused to execute inline script because it violates the following Content Security Policy directive: "script-src 'self'". Either the 'unsafe-inline' keyword, a hash ('sha256-b123b8a70+4jEj+d6gWI9U6IilUJIrlnRJbRR/uQl2Jc='), or a nonce ('nonce-...') is required to enable inline execution.` We highly discourage the use of unsafe-inline and instead recommend using CSP nonces in script tags, which we parse and support in our CDN.

## Frequently Asked Questions (FAQs)

Is Page Shield enabled for my account?

- Yes, Page Shield is available by default for all B2C Commerce customers. However, you must define Policies and Notifications to fully use this functionality.

How do Page Shield Policy actions work?

- Page Shield logs any resources not covered by the policy without blocking them. Use this action to validate a new policy before deploying it. Resources not covered by the policy are reported in Policy violation logs.
- Page Shield blocks any resources not explicitly allowed by the policy. After validating a new policy with the Log action, switch to the Allow action to make sure that your policy does not block essential application resources, which could affect your application's end users. Policies with the Allow action log Policy violations for any blocked resources.

Does Page Shield detect inline scripts?

- Yes, inline scripts can be blocked with a Page Shield policy. However, these are not reported in the GET scripts identified by Page Shield and are not included in the Policy violation logs.

Are the CSP reports sampled?

- Yes, Page Shield adds a CSP report-only HTTP header to monitor web page resources to a sample of sent responses. This means there might be a small delay between deploying a script or cookie and having its data in GET scripts identified by Page Shield.

Why do I not see scripts after activating Page Shield?

- Page Shield uses a sampling approach to gather information efficiently, rather than collecting data on every single page view. Domains with lower traffic might take longer to generate initial reports. To speed up the reporting process, actively generate traffic to your application, providing Page Shield with more data to work with, leading to faster report generation.

Why do I see scripts that I do not recognize?

- Scripts often reference other scripts outside your application. If you see unexpected scripts, check them for signs of malicious activity. Retrieve the list of scripts using the [getPageShieldScript](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getPageShieldScript) endpoint.

Why do I see warnings in my browser's developer tools related to Content Security Policy (CSP)?

- Page Shield uses a CSP report-only directive to gather a list of all scripts running on your application. Some browsers display these scripts as warnings in the console pane of their developer tools. For example:

  ```json
  [Report Only] Refused to execute inline script because it violates the following Content Security Policy directive: "script-src 'none'".
  Either the 'unsafe-inline' keyword, a hash ('sha256-RFWPLDbv2BY+rCkDzsE+0fr8ylGr2R2faWMhq4lfEQc='), or a nonce ('nonce-...') is required to enable inline execution.
  ```

  Safely ignore these warnings, as they are related to the reports that Page Shield requires to detect loaded scripts.

Why do I get policy violation reports for a domain I allowlisted?

- Policy violations reported via CSP's report-only directive do not consider any redirects or redirect HTTP status codes. This is by design for security reasons. The format of the CSP report-only HTTP header added by Page Shield is as follows:

  ```text
  content-security-policy-report-only: script-src 'none'; connect-src 'none'; report-uri https://csp-reporting.cloudflare.com/cdn-cgi/script_monitor/report?<QUERY_STRING>
  ```

**note:** - The SFCC CDN provider adds the CSP report-only HTTP header used to monitor web page resources to a sample of sent responses. Configuring Page Shield log policies adds other CSP report-only headers to responses. The SFCC CDN provider won't perform any sampling for these report-only headers related to customer-defined policies.
- Some third-party services that you might want to cover in your Page Shield allow policies perform redirects. For example, Google Ads does not work well with CSP policies. If you add the `adservice.google.com` domain to an allow policy, you might receive policy violation reports for this domain due to redirects to a different domain not present in your allow policy. In such cases, the violation report still mentions the original domain, not the redirected destination domain, which can cause some confusion. To address this issue, add the domain of the redirected destination to your allow policy. You may need to add several domains to your policy due to redirects.

How do merchants use eCDN to achieve PCI 3.x compliance?

- eCDN helps merchants meet PCI DSS 2.0 and 3.0 requirement 6.6 through its Web Application Firewall (WAF). Additionally, eCDN supports the latest TLS encryption version, which is crucial for PCI compliance.

How do I get a complete list of the payment page scripts that are loaded and executed in the shopper's browser?

- Obtain detailed information about the third-party scripts loaded on your domain's pages by using the CDN Zones API endpoint. For PCI compliance, filter the page URL and list scripts that are loaded for your payment pages.

Which alerts do the PCI webhook notifications contain?

- Webhook notification types for PCI 4.0 are preconfigured and cannot be modified or customized. The included alerts are:
  - New Code Change Detection Alert: Get notified when the code of a JavaScript file loaded by your users has changed.
  - New Malicious Script Alert: Get notified when a JavaScript file loaded by your users is classified as malicious.
  - New Resources Alert: Get notified when your users load a new resource that has not previously been seen.

Can I get webhook notifications without creating a Page Shield Policy?

- No, a Page Shield policy is necessary in each proxy/legacy zone to receive alerts for script changes, additions, or malicious script detections. For zones with `Policies configured`, you do not receive notifications for resources blocked by an allow policy. [Review these policy violation logs in the Log Center using Logpush](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/cdn-access-violation-logs.md).

Do the PCI 4.0 tools work in both legacy and proxy Zones?

- Yes, The CDN ZONES API endpoints enable PCI policy, notifications, and log configurability in both legacy and proxy zones. Migrating to a proxy zone is recommended and is required for Hyperforce enablement.

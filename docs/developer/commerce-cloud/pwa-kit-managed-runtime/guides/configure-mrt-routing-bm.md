---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e8966d98d4a3211193b2f2737535cba643142d66aab0226ae6969c10766bf88
title: Configure MRT Routing Rules in Business Manager
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/pwa-kit-managed-runtime/guides/configure-mrt-routing-bm.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/configure-mrt-routing-bm.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 472abfcbcc8aba67577086c5cf6f3570a4f5e249c305ffca32105915b9898c6d
products:
  - B2C Commerce
---
# Configure MRT Routing Rules in Business Manager

Starting with B2C Commerce version 25.4, you can configure routing rules for embedded content delivery network (eCDN) by using Business Manager as an alternative to the [createCustomRule API](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=createCustomRule) (CDN API).

By using Business Manager instead of the CDN API to route traffic to your Managed Runtime (MRT) environment, you can:

- Speed up CDN setup with an intuitive UI.
- Simplify deployment processes.

This guide explains how to use Business Manager to view, create, edit, or delete routing rules for zones in a Progressive Web App (PWA) Kit site or [hybrid storefront](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/hybrid-implementation.html).

**note:** This guide applies to you if you’re using eCDN, it doesn’t apply if you’re using the MRT CDN or a third-party CDN. See [Decide which CDN to Use](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/decide-on-cdn.html).

## Prerequisites

Before you configure routing rules:

- Define your hostnames in the alias file. To do so, in Business Manager, click App Launcher ![App Launcher](https://developer.salesforce.com/docs/media/shared/appLauncher.png) and then select **Merchant Tools > _Your Site_ > SEO > Aliases**.
- Find the zone ID of the eCDN zone to be used with Managed Runtime. To get this info, use the [getZonesInfo](https://developer.salesforce.com/docs/commerce/commerce-api/references/zones?meta=getZonesInfo) endpoint of the CDN Zones API.
- Complete the steps under [Before You Begin](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/launching-your-storefront.html#before-you-begin).

## Considerations

Here are a few points to consider when you create a rule expression:

- Include one expression per rule.
- You can set up all paths or specific paths for a particular hostname to be forwarded to MRT.
- When you create or edit a routing rule, if you don’t provide paths in a rule expression and you select only a hostname, all traffic is routed to MRT.
- The structure of the rule expression differs slightly when creating rules using Business Manager instead of the CDN API. When you configure rules in Business Manager, leave the http.host field out of the rule expression. You select the hostnames separately on the page, and they’re automatically prepended to the rule expression during rule creation. Requests are directed to your specified MRT origin.
- If you provide a single path, the path condition is combined with the host condition using an "AND" operator. This means that both the host and the path conditions must be true for the rule to take effect.
- When you provide multiple paths using an "OR" operator, if any of the specified paths match, the rule takes effect.

In this example, the rule applies if the URL path starts with either `/products` or `/be/fr/home-page` followed by any number of characters.

`http.request.uri.path matches "^/products" or http.request.uri.path matches "^/be/fr/home-page.*"`

For more examples, see [Create a Routing Rule](#create-a-routing-rule).

## View Routing Rules

**note:** Routing rules are configured per **zone**.

1. In Business Manager, navigate to the Embedded CDN Settings page.
2. Locate the zone you wish to view.
3. Click on the caret dropdown to the right of the zone.
4. Select **Configure Routing Rules**.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/view-routing-rules2.png)

The following page displays the existing routing rules for the selected zone. Click the caret icon next to each rule to expand or collapse the rule details. You can also use the search bar to quickly filter rules by name.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/view-routing-rules-list.png)

## Create a Routing Rule

To route traffic to a Managed Runtime environment, create a routing rule.

1. In Business Manager, on the Configure Routing Rules page, click **New Rule**.
2. Fill out the required input fields. Refer to the tooltips for additional information regarding each field.
3. (Optional) A few rule templates are available to help you get started. They provide a foundation for building rule expressions based on your specific use case. For some key points that apply to rule expressions, see [Considerations](#considerations).

### Example 1

This example shows how to route all traffic to MRT.

- On the Rule Template list, select **Recommended Fully Composable**.
- Leave the Rule Expression field blank.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/route-all-traffic-to-mrt.png)

### Example 2

This example shows how to route only specific paths to MRT.

- On the Rule Template list, make a selection.
- In the Rule Expression field, enter specific paths to route to MRT.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/route-specific-traffic.png)

4. Click **Save**.
5. When the confirmation message appears, click **Save** again to create the rule.

After a moment, the newly created rule is visible on the Configure Routing Rules page.

## Edit a Routing Rule

You can update an existing routing rule. For example, you can route traffic to a different Managed Runtime environment or make updates if the structure of your site URLs changed.

1. In Business Manager, on the Configure Routing Rules page, locate the routing rule you wish to edit.
2. Click **Edit**.
3. Update the fields as desired. For some key points that apply to rule expressions, see [Considerations](#considerations).
4. Click **Save**.
5. When the confirmation message appears, click **Save** again to update the rule.

![Associated screenshot](https://developer.salesforce.com/docs/media/pwa-kit-managed-runtime/edit-rule.png)

After a moment, the updated rule is visible on the Configure Routing Rules page.

## Delete a Routing Rule

If you're switching to a third-party CDN or you no longer want to route a particular path from eCDN to MRT, you can delete a routing rule.

1. In Business Manager, on the Configure Routing Rules page, locate the routing rule you wish to edit.
2. Click **Delete/Trash**.
3. When the confirmation message appears, click **Delete** to delete the rule.

After a few seconds, the rule is removed from the Configure Routing Rules page.

## See Also

- [Decide which CDN to Use](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/decide-on-cdn.html)
- [CDN Routing Rules for Hybrid Implementations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ecdn-rules-for-phased-headless-rollout.html)
- [Pre-Build and Go-Live Best Practices Checklist](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/pwa-best-practices.html)
- [Launch Your Storefront](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/launching-your-storefront.html)

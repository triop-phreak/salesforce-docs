---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb512d0da3597ee9a0b2680e997680e61060b9b7d09e284232b5451c25531984
title: Manage How URLs Open from Your App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_url_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_url_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 30098bf8aa3493fcf44e29d749af6499bc3c668a575090db980921a377792cac
description: In your app’s Setup for Mobile Publisher project, use the URL Management section to configure how URLs open from your Mobile Publisher for Experience Cloud app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Manage How URLs Open from Your App

In your app’s Setup for Mobile Publisher project, use the URL Management section to configure how URLs open from your Mobile Publisher for Experience Cloud app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: Lightning Experience</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Publisher available in: production only (not sandbox)</td></tr></tbody><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20675e84">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20675e84 ">To create and modify a Mobile Publisher project:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20675e84 ">Manage mySalesforce Apps</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20675e84 ">To create and modify a site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20675e84 ">Create and Set Up Experiences</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note The settings that you configure in the URL Management section apply only to your Experience Cloud site. If you set up your app to open a third-party site within your app, the URL Management settings don’t apply to links on the third-party site.

URL handling follows a unified precedence model on both Android and iOS. The behavior depends on how the URL is triggered.

- **Login Interception:** If a URL is intercepted during the login process and isn’t configured in URL Management, it opens within the login screen automatically. This ensures that intermediate authentication steps, such as Multi-Factor Authentication (MFA) and SAML flows, work seamlessly without extra configuration.
- **In-App Interception:** If a link clicked within the app isn’t configured in URL Management, it defaults to opening within the app on both Android and iOS.
- **HAM Event (navigateToExternalURL):** If a URL triggered by a HAM event isn’t configured in URL Management, it opens using the Default URL Opening Method.

Android now validates both the domain and the specific Experience Cloud site path when determining whether a URL is a site URL, matching iOS behavior. For example, in https://capricornjuices.my.site.com/capricornjuices/s/, the domain is https://capricornjuices.my.site.com and the site path is capricornjuices/s/. This prevents links to external sites on the same domain from being incorrectly treated as Experience Cloud site URLs.

In the URL Management section, you can set links to open from your app in these ways.

In-App Web View: Opens inside the Experience Cloud app as a web view.

![Open in app](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_playground_in_app_mobile.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note Opening URLs in a web view doesn’t have the same experience or functionality as the full Safari or Chrome browser. App navigation and back buttons aren’t available in the in-app web view.

In-App Browser URLs: Opens inside the Experience Cloud app using an in-app browser.

![Open in app browser](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_playground_in_app_browser_mobile.png)

External Browser URLs: Opens outside the Experience Cloud app using the device’s default external browser.

![Open in an external browser](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_playground_external_mobile.png)

In-App Shared Cookie Browser URLs: Opens inside the Experience Cloud app’s in-app browser and shares cookies with the main web view.

![Open in an internal shared cookie browser](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_playground_internal_mobile.png)

1. From Setup, in the Quick Find box, enter Mobile Publisher, and then select **Mobile Publisher**.
2. Find the project for your Experience Cloud app, and then click **Continue**.
3. In the URL Management section, select the **Default Method for Opening URLs**.
    
    ![The field to select the default method for opening URLs](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_default_url.png)
4. For any exceptions, enter those URLs in the corresponding field for the exception method. In each exception method field, enter a comma-separated list of up to 30 URLs.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)
    
    Important Don’t enter your Experience Cloud site URL, including the base domain or login URL, in URL-management fields. Your site URL isn’t supported in URL-management configurations and can cause issues with login and authentication.
    
    Experience Cloud site URLs with a specific destination are supported. For example, https://example.my.site.com/privacy-policy is supported, but https://example.my.site.com/ isn’t supported.
    
    ![The fields to enter URLs that your app opens using an exception method](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/branded_apps_exception_urls.png)

**Custom URI Schemes and Non-HTTP/HTTPS Links**

Under Unified URL Management (UUM), links that use non-HTTP/HTTPS schemes require extra configuration to work correctly.

- **Outbound Custom URI Schemes:** If your app deep links to external native apps using custom URI schemes (such as myapp://, kotak://, or ibl://), add those schemes to the **Allowlist Custom URL Schemes** field in Android or iOS Setup. Links that aren’t allowlisted fail with `ERR_UNKNOWN_URL_SCHEME`.
- **Non-HTTP/HTTPS Schemes on iOS:** Links using tel:, mailto:, and maps: can fail on iOS Publisher apps if UUM routes them to the in-app browser. To prevent this, configure those links to open in an external browser in URL Management.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important The **Allowlist Custom URL Schemes** field and the URL Management fields are separate configurations. You must set up both independently.

#### See Also

- [Test How URLs Open in the Playground Publisher App](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground_url.htm&release=264.0.0&type=5 "In the Playground Publisher app, use the URL Management section to test the URL management settings for your Mobile Publisher for Experience Cloud app. Use the export from the Playground Publisher app to enter your URL management settings in Setup for Mobile Publisher.")
- [Considerations Before Changing Your Experience Cloud Site URL](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_url_change.htm&release=264.0.0&type=5 "Before updating the Experience Cloud site URL for your branded Experience Cloud app, review the potential impacts of making the change.")
- [Preview Your Mobile Experience Cloud Site with Publisher Playground (Beta)](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground.htm&release=264.0.0&type=5 "The Publisher Playground app is a non-branded version of the Mobile Publisher for Experience Cloud app. This app lets you quickly preview and evaluate the in-app experience of your Experience Cloud sites before you purchase any Mobile Publisher licenses.")
- [Enable Cross-Website Tracking for the Publisher Playground App (iOS)](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground_cross_site_tracking.htm&release=264.0.0&type=5 "With iOS 14, Apple placed additional tracking restrictions on third-party applications. These tracking restrictions can prevent your custom web content from appearing in the Publisher Playground app.")
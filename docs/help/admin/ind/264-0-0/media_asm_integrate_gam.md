---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 90d4f922ce75bf8cc1e13852033d6fc19c12a0c39362219449841b4ed8d2fec4
title: Integrate Google Ad Manager with Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_integrate_gam.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_integrate_gam.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05f73337ed56006f7de4b7cf0cf308bf81ecb11797181ffe28c00948e7148995
description: Use Advertising Sales Management to efficiently manage advertising campaigns by centralizing and streamlining the process across multiple ad servers. To streamline the fulfillment process for direct-sold and programmatic advertising campaigns, you can integrate your Google Ad Manager with your Advertising Sales Management org.
products:
  - Media
release: "264"
---
# Integrate Google Ad Manager with Advertising Sales Management

Use Advertising Sales Management to efficiently manage advertising campaigns by centralizing and streamlining the process across multiple ad servers. To streamline the fulfillment process for direct-sold and programmatic advertising campaigns, you can integrate your Google Ad Manager with your Advertising Sales Management org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: all editions |

Before You Begin

Make sure that your Google account has access to the Google Ad Manager network. See [Get started with Google Ad Manager](https://support.google.com/admanager/?hl=en#topic=7505988).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note For an overview of the Google Ad Manager integration components and workflow, see [Understand Google Ad Manager Integration with Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_gam_integration_overview.htm&release=264.0.0&type=5 "Advertising Sales Management with Google Ad Manager involves two integrations: a pre-built orchestration plan, and an integration procedure called Check Availability. Learn more about the integration details and expected integration workflow.").

You can also create campaigns directly in ad servers such as Google Ad Manager. For example, a publisher can have multiple ad servers. To set up ‌advertising campaigns on different ad servers, you must manually add campaign details on each ad server manually. This manual method increases the chances of errors and operational costs. Advertising Sales Management gathers and distributes advertising campaign context and metadata to their respective ad servers. This convergence reduces manual data re-entry, minimizes errors, and eliminates the need for constant switching between ad servers. This approach saves time and reduces operational costs.

1. Create the OAuth2 credentials. See [Google Ad Manager documentation](https://developers.google.com/ad-manager/api/authentication#webapp).
2. From Setup, in the Quick Find box, enter Auth, and select **Auth. Providers**.
3. Click **New**.
4. Select **Open ID Connect** as the provider type.
5. In Consumer Key and Consumer Secret, enter the client ID and secret that you obtained from Google Ad Manager.
6. Enter https://accounts.google.com/o/oauth2/auth?access\_type=offline&approval\_prompt=force as the Authorize Endpoint URL.
7. Enter https://oauth2.googleapis.com/token as the Token Endpoint URL.
8. To generate the Callback URL, save your changes.
9. Copy the Callback URL and go to the Credentials tab under APIs and Services in your Google Cloud Platform console.
10. Add the Callback URL under Authorized redirect URIs.
11. From Setup,in the Quick Find box, enter Name, and select **Named Credentials**.
12. Click **New**, and then enter the URL of the callout endpoint and the required authentication settings.
13. Save your changes.
14. [Create an ad server record](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_ad_server_record.htm&release=264.0.0&type=5 "An Ad Server record in Advertising Sales Management includes the names of the ad server and application, network ID, allowed priority types, and named credential. Named credentials are a secure way to manage and authenticate external APIs or services.").
15. [Create an ad server user record](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_ad_server_user_record.htm&release=264.0.0&type=5 "An Ad Server User record in Advertising Sales Management contains information about the user, ad server, and User Ad Server Identifier.").
16. [Create an ad server account](https://help.salesforce.com/s/articleView?id=ind.media_asm_create_an_ad_server_account.htm&release=264.0.0&type=5 "An Ad Server Account record in Advertising Sales Management contains the advertiser, the ad server, and the account ad server identifier. This record captures the mapping of an account with an ad server.").
17. [Create an ad space specification record for digital content](https://help.salesforce.com/s/articleView?id=ind.media_asm_set_up_a_digital_media_product.htm&release=264.0.0&type=5 "To sell digital media placements through Advertising Sales Management, create your digital media ad product records.").
18. Make sure that the currency set in Google Ad Manager matches the currency set in the Advertising Sales Management org.
    
    See [Google Ad Manager documentation](https://support.google.com/admanager/answer/177495?hl=en).

The Named Credentials entry is created and you can use it in Integration Procedures to make API calls to Google Ad Manager. You can authenticate the API calls triggered from your Advertising Sales Management org to Google Ad Manager using OAuth2 before you can use them in Integration Procedures in your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note You must enable API access in the Google Ad Manager network. See [Configure your Ad Manager Network](https://developers.google.com/ad-manager/api/start#enable_api).

**See Also:**

- [Turn on API Access for Google Ad Manager](https://support.google.com/admanager/answer/3088588?hl=en&amp;ref_topic=7169373)
- [Add a service account user for Google Ad Manager API access](https://support.google.com/admanager/answer/6078734?hl=en&amp;ref_topic=7169373)
- [Network Settings for Google Ad Manager](https://support.google.com/admanager/topic/7169373?hl=en&amp;ref_topic=28217)

## Update the Google Ad Manager API Version

For best results, ensure that you're using the latest API version. If you're using an older API version, update the endpoint URL in the associated Named Credentials record page and Vlocity Integration Setting Custom Metadata Types record page.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From Setup, in the Quick Find box, enter Named and click **Named Credentials**.
2. From the list, select the Label for the Google Ad Manager named credential.
3. Click **Edit**.
4. Update the **URL** to http://ads.google.com/apis/ads/publisher/<latestVersion>.
5. Click **Save**.
6. In the Quick Find box, enter custom metadata and select **Custom Metadata Types**.
7. Click **Vlocity Integration Setting**.
8. Click **Manage Vlocity Integration Settings**.
9. Click **NetworkNamespace**.
10. Click **Edit**.
11. Update the **Default Value** to https://www.google.com/apis/ads/publisher/<latestVersion>.
12. Save your changes.

Advertising Sales Management is updated to use the specified Google Ad Manager API version.
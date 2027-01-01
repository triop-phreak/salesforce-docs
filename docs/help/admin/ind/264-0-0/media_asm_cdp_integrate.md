---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b552156c180635db7db8c490f170e3b5e76c5c0352f89fd60aaab07f9dd64e8
title: Integrate Salesforce Data 360 with Advertising Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_cdp_integrate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_cdp_integrate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 488e3f42b80e77b82e3d8defddb4d0fbaf3ed72af13f8da690460213941d81aa
description: Set up audience segments, create Lightning pages, and import audience segments to use Data 360 with Advertising Sales Management in Media Cloud.
products:
  - Media
release: "264"
---
# Integrate Salesforce Data 360 with Advertising Sales Management

Set up audience segments, create Lightning pages, and import audience segments to use Data 360 with Advertising Sales Management in Media Cloud.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76277e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76277e87 ">To access Media Cloud features</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76277e87 ">MediaCloudBaseRuntime</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76277e87 ">To access Advertising Sales Management features</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76277e87 ">
              <p>AdSalesManagementPsl</p>
              <p style="margin-bottom:0;">AdSalesRuntime</p>
            </td>

          </tr>
        </tbody>
      </table>

Salesforce recommends that you [integrate Google Ad Manager with Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_integrate_gam.htm&language=en_US).

- **[Create a Lightning Page to Import Salesforce Data 360 Segments](https://help.salesforce.com/s/articleView?id=ind.media_asm_cdp_integrate.htm&release=264.0.0&type=5)**  
    In the Lightning App Builder, build a Lightning Page that's used for importing Salesforce Data 360 segments into Advertising Sales Management.
- **[Create and Enable the Dataspace Custom Setting](https://help.salesforce.com/s/articleView?id=ind.media_asm_cdp_integrate.htm&release=264.0.0&type=5)**  
    Set up your audience segments in Advertising Sales Management so that it can use Salesforce Data 360. The custom setting stores the API name of the DataSpace, which is essential for integrating and importing segments from Salesforce Data 360 into Advertising Sales Management.
- **[Set Up Target Audience in Advertising Sales Management](https://help.salesforce.com/s/articleView?id=ind.media_asm_cdp_integrate.htm&release=264.0.0&type=5)**  
    Use the segments from Salesforce Data 360 to define audience segments in Advertising Sales Management.
- **[Import Audience Segments from Salesforce Data 360](https://help.salesforce.com/s/articleView?id=ind.media_asm_cdp_integrate.htm&release=264.0.0&type=5)**  
    Bring the audience segments from Salesforce Data 360 to Advertising Sales Management, and use these segments to target your audience while creating your media plan in Advertising Sales Management. Imported Data 360 audience segments are also uploaded to Google Ad Manager, if you've integrated Advertising Sales Manager with the ad server.

## Create a Lightning Page to Import Salesforce Data 360 Segments

In the Lightning App Builder, build a Lightning Page that's used for importing Salesforce Data 360 segments into Advertising Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Go to **Settings** and then click **Setup**.
2. In Quick Find, enter App Builder, and click **Lightning App Builder**.
3. Click **New**.
4. Select **App Page** and then click **Next**.
5. Enter a label for your page and click **Next**.
6. In the left pane, select **One Region** and then click **Finish**.
7. Drag the CDP Flexcard to the empty area in the center of the builder screen, and then click **Save**.
8. Select the option to add the page to the navigation menu.

The Lightning Page is created and can be accessed through the App Launcher to import Salesforce

Data 360

segments.

## Create and Enable the Dataspace Custom Setting

Set up your audience segments in Advertising Sales Management so that it can use Salesforce Data 360. The custom setting stores the API name of the DataSpace, which is essential for integrating and importing segments from Salesforce Data 360 into Advertising Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From Setup, in the Quick Find box, enter Custom Settings and then select **Custom Settings**.
2. Click **Manage** next to Media Configuration.
3. Create a custom setting with **Name** as CDP\_DataSpaceName, and **Text Value** as the API name of the DataSpace.
    
    Only one DataSpace name is supported in the Text Value field.

## Set Up Target Audience in Advertising Sales Management

Use the segments from Salesforce Data 360 to define audience segments in Advertising Sales Management.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. Create the targeting category **Audience Targeting**, with the segment **Audience Segment** under it.
    
    For the Digital media type, you can leave the AvailableValues field empty, if it doesn't already contain a label-value pair.
    
    See [Target Ad Sales Customers with Categories and Segments](https://help.salesforce.com/s/articleView?id=ind.media_asm_about_targeting_categories_and_segments.htm&language=en_US).
2. From Setup, in the Quick Find box, enter Custom Settings and then select **Custom Settings**.
3. Select **sfiAdsTargetingConfiguration**.
4. Create these custom records as part of the **sfiAdsTargetingConfiguration** custom setting.
    
    gamApplicationName. Name of the Ad Manager 360 instance. A sample value for this field is GAM\_Sandbox.
    
    gamCalloutBaseUrl.
    
    Base URL for the Ad Manager API calls.
    
    The format is `callout:<named_credential_name_for_ad_manager_connection>`. A sample value for this field is callout:GAM\_1234567890.
    
    gamNamespaceUrl.
    
    The namespace URL for the endpoint version. The API version of the gamNamespaceUrl must match the URL field of the named credential created for the ad manager API call authentications.
    
    For example, if the URL in the named credential has version v202208, then the API version in the gamNamespaceUrl field must also be v202208. Make sure that you're using [the latest Google Ad Manager API version](https://developers.google.com/ad-manager/api/deprecation). A sample value for this field is https://www.google.com/apis/ads/publisher/v202208.
    
    gamNetworkCode. The network code of the Google Ad Manager instance. A sample value for this field is 1234567890.
    
    membershipExpirationDays. The number of days a visitor remains a member of a segment before being removed for not meeting the Page Views goal. Since the audience segments from Salesforce Data 360 are also added to Google Ad Manager, the membershipExpirationDays custom setting must be set to a value between 1 and 540 days. To set different values for the membershipExpirationDays for each segment imported from Salesforce Data 360, manually set the value in the audience segment page of Google Ad Manager after importing the segment data. A sample value for this field is 30.
    
    requestTimeout. (Optional) Timeouts could happen when API calls are made to Google Ad Manager while importing audience segments data. If this custom record is not created, or if the value is not set, then the request times out after 10 seconds, by default. The maximum allowed value for this setting is 120000 milliseconds. A sample value for this field is 120000.

## Import Audience Segments from Salesforce Data 360

Bring the audience segments from Salesforce Data 360 to Advertising Sales Management, and use these segments to target your audience while creating your media plan in Advertising Sales Management. Imported Data 360 audience segments are also uploaded to Google Ad Manager, if you've integrated Advertising Sales Manager with the ad server.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. From the App Launcher, find and select **CDP Segments**.
2. Click **Query Segment**.
    
    Active targeting segments in Salesforce Data 360 are shown.
3. Select the targeting segments that you want to import into Advertising Sales Management.
    
    The segments you've selected are imported into Advertising Sales Management and Google Ad Manager, if you've integration the ad server with Advertising Sales Management. The imported segments are available in the audience targeting modal of the create media plan screen, and also under Audience in your Google Ad Manager Inventory.
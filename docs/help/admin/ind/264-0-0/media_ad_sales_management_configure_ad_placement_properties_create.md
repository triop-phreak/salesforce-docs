---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09925eaa06a3d5bfb59700e7dc40f5e7ab7b9126fef9ff46ff94184c27ed6eaa
title: Create Media Properties and Ad Attributes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_configure_ad_placement_properties_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_configure_ad_placement_properties_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd52c6539e659b6d5cdddba4b4baa4863868deba738939e127d032f456ee63bf
description: Add the details of your company's digital media properties where you serve advertisements to your customers. Also, add granular details about the spaces where ads are served on your media properties and map the dimensions of the creatives that are served with the ad spaces the creatives belong to.
products:
  - Media
release: "264"
---
# Create Media Properties and Ad Attributes

Add the details of your company's digital media properties where you serve advertisements to your customers. Also, add granular details about the spaces where ads are served on your media properties and map the dimensions of the creatives that are served with the ad spaces the creatives belong to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117529e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e62 ">To create media properties and ad attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e62 ">Media Cloud Designer permission set</td>

          </tr>
        </tbody>
      </table>

## Create Media Properties

Here are some of the key aspects of a digital media property that you can specify in Salesforce:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117529e115">Attribute</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117529e118">Action</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e115 ">Media property's name and classification</td>

              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e118 ">Enter the name of the media channel and select the property's type and pricing
                category.</td>

            </tr>
            <tr class="">
              <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e115 ">Media property's target audience</td>

              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e118 ">Select the languages and the geographical areas that the media property is available
                in, and enter the customer groups that the property caters to and the reach of the
                property.</td>

            </tr>
            <tr class="">
              <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e115 ">Media property's publication frequency</td>

              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e118 ">Select the frequency at which the content on the media property is refreshed.</td>

            </tr>
            <tr class="">
              <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e115 ">Media property's activity period</td>

              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e118 ">Select whether the property is currently active and enter the dates for the period
                during which the media property serves content.</td>

            </tr>
            <tr class="">
              <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e115 ">Media property's publisher</td>

              <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e118 ">
                <p>If your company runs multiple publishing brands, each with its own media properties,
                  select the account that represent the child brand that the media property belongs to.</p>
                <p style="margin-bottom:0;">For
                  example, Gotham Media has two publishing brands, Gotham Web and Gotham App. The media
                  properties of each brand is related to the brand's account.</p>
              </td>

            </tr>
          </tbody>
        </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip If you find the picklist values that aren't eligible for your company or can't find picklist values that you require, ask your admin to either deactivate the invalid values or add values for the picklist fields in the Media Channel object. For example, if your company only owns media properties that are of the type Digital, the admin can deactivate value such as Outdoor and Print.

1. From the App Launcher, find and select **Media Channels**.
2. Click **New**.
3. Enter the details of a media property.
4. Save your changes.

## Add Ad Spaces

Here are some of the key specifications of an ad space that you can specify in Salesforce:

 
| Attribute | Action |
| --- | --- |
| Ad space's name and space type | Enter a name for the ad space and select the space type. |
| Ad space's external ad server details | Select the ad server that serves ad on the ad space and enter the unique identifier of the ad space on the external ad server. |
| Ad space's schedule | Select the start and end date time and the days of the week when the ad spaces serves ads. Also, if the ad space is currently serving ads, activate it. |
| Ad space's type | Select whether the ad space serves a single ad or is a group that can serve multiple ads. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip If you can't find ad space types that you offer to advertisers and agencies, ask your admin to add the space types as picklist values in the Ad Space Type field of the Ad Space Specification object.

1. Navigate to the media channel for which you want to create ad spaces.
2. Click **Related**.
3. On the Ad Space Specifications related list, click **New**.
4. Enter the details of the ad space.
5. Save your changes.

## Add Child Ad Spaces to Ad Space Groups

Before you add the ad spaces to an ad space group, ensure that the Ad Space Specification records for the ad space groups and child ad spaces are available in Salesforce:

1. Navigate to the ad space that you want to add to an ad space group.
2. Click **Related**.
3. On the Ad Space Groups related list, click **New**.
4. Enter a unique name of the relationship between the ad space group and ad space, and select the ad space group that the ad space is a part of.
5. Save your changes.

## Add Creative Dimensions

You can add the dimensions of the different ad creatives that your company offers to advertisers and agencies and the type of creative that the dimensions support. For creatives sizes that support audio and video formats, also enter the run time for the creatives. If your ad creative size type has a unique identifier in your company's external ad server, enter the unique identifier as well.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip Before you add the creative size types, work with the admin to ensure that the various types of creatives that you company offers is available as picklist values in the Creative Type field of the Ad Creative Size Type object.

1. From the App Launcher, find and select **Ad Creative Size Types**.
2. Click **New**.
3. Enter that details of an ad creative size type.
4. Save your changes.

## Map Creative Dimensions to Supported Ad Spaces

Each ad space can only serve ads of a specific set of dimensions. After you've added the ad spaces and creative size types, map the ad spaces with the creative sizes that they support.

Here are a few key attributes that help define the relationship between an ad space and a creative size type:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117529e451">Attribute</th>
              <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d117529e454">Function</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e451 ">Appearance order</td>

              <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e454 ">Specifies whether the creative size is for the primary creative served on the ad
                space or for ads that accompanies the primary creative.</td>

            </tr>
            <tr class="">
              <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e451 ">Rank</td>

              <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e454 ">
                <p>Specifies the rank of the creative size type among all the creative sizes that the ad
                  space supports.</p>
                <p style="margin-bottom:0;">In an ad placement in a media plan is associated with multiple ad space
                  creative size types, then the sequence in which the ad placement's discounts are
                  calculated for each ad space creative size type depends on the rank of the ad space
                  creative size type.</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e451 ">Default</td>

              <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e454 ">Indicates whether the creative size is the default one for the ad space.</td>

            </tr>
            <tr class="">
              <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e451 ">Autoselected companion</td>

              <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e454 ">Indicates whether the creative size is the default size for companion creatives
                served on the ad space</td>

            </tr>
            <tr class="">
              <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e451 ">Price adjustment</td>

              <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d117529e454 ">Specifies the discount type and the value of the discount your company offers to
                advertisers for ads that are served of the selected creative size on the ad space.</td>

            </tr>
          </tbody>
        </table>

1. Navigate to the ad creative size type that you want to map to an ad space.
2. Click **Related**.
3. On the Ad Space Creative Size Type related list, click **New**.
4. Select the ad space specification that creative size is mapped to and enter the details that define the relationship.
5. Save your changes.
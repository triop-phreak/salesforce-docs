---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c84d1fb6aca80f9a8797f7bcf7fff92f9b95050350e8a7476d3072fd71028d27
title: Prepare Your App’s Information for Android
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_prepare_assets_sfdc_android.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_prepare_assets_sfdc_android.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: be6c1a6a322983a77c1348538a259889d1a7cc88a2a476ba6d46d5ddae9c7554
description: Let’s look at what elements you can apply your company’s branding to in the Salesforce app for Android.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Prepare Your App’s Information for Android

Let’s look at what elements you can apply your company’s branding to in the Salesforce app for Android.

Here’s what you provide for your Mobile Publisher project to brand your own Salesforce app for Android:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)

Note All image assets are PNG format. In the following section, image-related specifications are provided for your convenience. Since specifications frequently change, consult [Add preview assets to showcase your app](https://support.google.com/googleplay/android-developer/answer/1078870) in Play Console Help and [Google Play icon design specifications](https://developer.android.com/distribute/google-play/resources/icon-design-specifications) in Google Play Brand & marketing resources for the latest image-formatting guidelines. See also [Support different pixel densities](https://developer.android.com/training/multiscreen/screendensities) in the Android Developer Guide.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7030e64">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7030e67">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>Product Details</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">App Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">The name under the app icon on the device. This name is different from the Google
            Play Title. Max 12 characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">App Help URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">A URL with help information for your app. Your users can access this link from
            the bottom of your app's Navigation Menu. If you leave this field blank, it defaults
            to the standard Salesforce Help URL.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Google Play Default Language</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 "> The default language to display for your listing on the Google Play Store.
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Google Play Title</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">A specific name that isn’t too similar to existing app names on the Google Play
            Store. Max 30 characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Google Play Long Description</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">This description is for your listing on the Google Play Store. The best
            descriptions are concise, informative, and highlight the main features of your app.
            Max 4,000 characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Google Play Short Description</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">A quick description of your app on the Play Store app. The quick description
            expands to your app's full description. Max 80 characters.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>Authorized Domains</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Domain URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">The default set of domains to log in to are production and sandbox. If you don’t
            add an extra domain, production is the default domain. The URL must begin with
            https://.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Domain Label</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">
            <ul>
              <li>English only</li>

              <li>A-Z, a-z, 0–9</li>

              <li>Special characters: underscore (_), dash (-), period (.), and space ( )</li>

              <li>Max 20 characters</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>Beta Tester Information</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">First Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">First name of beta tester.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Last Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">Family name of beta tester.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Email Address</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">Email address of beta tester. Your beta tester receives an email when the beta
            version of your app is ready to test. The beta tester needs a Gmail or Google
            Workspace account.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>App Header Color</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Color</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">The background color for the header of the app. The Color format is 6 HEX digits.
            Must start with #. <em>*See below for example</em></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>App Loading Screen</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Loading Screen Color</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">The background color for the loading screen of the app. The Color format is 6 HEX
            digits. Must start with #. <em>*See below for example</em></td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">
            <p>Loading Screen Images:</p>
            <ul>
              <li>856 x 768 pixels</li>
              <li>642 x 576 pixels</li>
              <li>428 x 384 pixels</li>
              <li>321 x 288 pixels</li>
              <li>214 x 192 pixels</li>
            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">Image with the logo on the loading screen. 32-bit transparent PNG. <em>*See below
              for example</em></td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>Icons</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">
            <p>Google Play Store Icon:</p>
            <ul>
              <li>512 x 512 pixels</li>
            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">The Google Play Store icon shows up in your listing on the Google Play Store.
            Make your Google Play Store Icon the same design as your mobile device icons. Max
            1,024 KB. 32-bit PNG with alpha channel for transparency. </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">
            <p>Mobile Device Icons: </p>
            <ul>
              <li>192 x 192 pixels</li>
              <li>144 x 144 pixels</li>
              <li>96 x 96 pixels </li>
              <li>72 x 72 pixels </li>
              <li>48 x 48 pixels </li>
              <li>36 x 36 pixels </li>
            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">The mobile device icons show up on the mobile device itself. Make your mobile
            device icons the same design as your Google Play Store Icon.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">
            <p>Mobile Device Icons - Round:</p>
            <ul>
              <li>192 x 192 pixels</li>
              <li>144 x 144 pixels</li>
              <li>96 x 96 pixels </li>
              <li>72 x 72 pixels </li>
              <li>48 x 48 pixels </li>
              <li>36 x 36 pixels </li>
            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">For devices running Android 7.1 or later. If you don't provide these icons,
            devices running Android 7.1 or later display the icons you've uploaded in the "Mobile
            Device Icons" section. </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">
            <p>Push Notification Icons: </p>
            <ul>
              <li>48 x 48 pixels </li>
              <li>36 x 36 pixels </li>
              <li>24 x 24 pixels </li>
            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">Push notification icons display in several areas on an Android mobile device.
            Notifications provide short, timely, and relevant information about your app when it’s
            not in use, and the icon you upload is visible next to those notifications.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>Salesforce External Client App</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">The name displays when your users log in to your app for the first time. If
            possible, make the name the same as your App Store name. 5–40 characters. English
            only.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">
            <p>Icon:</p>
            <ul>
              <li>128 x 128 pixels</li>
            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">The external client app icon shows up when your users log in to your app for the
            first time. Make this icon the same design as your app icons. PNG format and max 100
            KB.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>Google Play Screenshots</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Screenshot</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">
            <p>Screenshots show up on your Google Play Store listing. The order of screenshots
              is the same in the store listing. 24-bit PNG (no alpha). 2–8 screenshots. Minimum 320
              pixels. Maximum 3,840 pixels. The maximum dimension of your screenshot can't be more
              than twice as long as the minimum dimension.</p>
            <p>If you don’t have access to your
              branded app to take screenshots, use the Publisher Playground app. </p>
            <p style="margin-bottom:0;">Avoid
              using a mobile browser for screenshots, as it can lead to your app being
              rejected.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>Google Play Feature Graphic</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">
            <p>Feature Graphic:</p>
            <ul>
              <li>1024 x 500 pixels</li>
            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">To be featured anywhere in Google Play, a feature graphic is required. The
            feature graphic shows up at the top of your store listing in the Play Store app.
            24-bit PNG (no alpha).</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>Google Play Promo Video</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Promo Video URL </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">
            <p>The promo video lets users know about current features of your app.</p>
            <ul>
              <li>Use an individual video's YouTube URL, and not a YouTube playlist or channel
                URL</li>
              <li>Don't use an age-restricted video</li>
              <li>Use the full YouTube URL instead of a shortened URL. For example, use
                https://www.youtube.com/watch?v=yourvideoid instead of
                https://youtu.be/yourvideoid</li>
              <li>For full accessibility, add closed captions and descriptive audio to your
                video</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d7030e64 d7030e67 ">
            <strong>Country Availability</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e64 ">Country Availability</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d7030e67 ">Choose the countries where you want your app to be available. Default is all
            countries.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/images/icon_note.png)

Note During standard Mobile Publisher submission, tablet and iPad screenshot fields are mandatory in Salesforce Setup. To skip uploading tablet or iPad screenshots in Setup, select the Binary Upload distribution method instead. For details on distribution options, see [App Distribution Methods](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_scope.htm&type=5&language=en_US).

\*_Example_

![App Header Color and App Loading Screen example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-mysalesforce-264-0-0-production-enus/2a1b288f-09b6-4e52-b505-b39124aa3d91/mysalesforce/images/app_header_loading_android.png)
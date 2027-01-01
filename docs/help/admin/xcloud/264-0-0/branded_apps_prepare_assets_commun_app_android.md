---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c79d3a5fee4c6cd44f24221615df05c7077758394d581ef81b8150c1caf3023
title: Prepare Your App’s Information for Android
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_prepare_assets_commun_app_android.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_prepare_assets_commun_app_android.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a0ac1223eaaf3230243bec32a2b03fe5b6e933ef5bfd968fb4095196f22fe026
description: Apply your company’s branding to assets for a Mobile Publisher for Experience Cloud Android app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Prepare Your App’s Information for Android

Apply your company’s branding to assets for a Mobile Publisher for Experience Cloud Android app.

Here’s what you need for your Mobile Publisher project, to brand your Mobile Publisher for Experience Cloud app for Android.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note All image assets are PNG format. In the following section, image-related specifications are provided for your convenience. Since specifications frequently change, consult [Add preview assets to showcase your app](https://support.google.com/googleplay/android-developer/answer/1078870) in Play Console Help and [Google Play icon design specifications](https://developer.android.com/distribute/google-play/resources/icon-design-specifications) in Google Play Brand & marketing resources for the latest image-formatting guidelines. See also [Support different pixel densities](https://developer.android.com/training/multiscreen/screendensities) in the Android Developer Guide.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important Almost all Mobile Publisher apps were moved to the External Client App framework in the Summer '25 release. If your app is one of a few still using Connected Apps, [refer to the help documentation](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_overview.htm&type=5&language=en_US) for any customizations you need to make.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18575e69">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18575e72">Description</th>
        </tr>
      </thead>
      <tbody id="branded_apps_prepare_assets_commun_app_android__tbody_il2_cgx_r5b">
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>Product Details</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Google Play Default Language</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Choose the app listing language on Google Play.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Google Play Title</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Must include the App Name. Choose a specific title that isn’t too similar to
            existing app names. Max 30 characters. Refer to <a href="https://support.google.com/googleplay/android-developer/answer/113469#store_listing" target="_blank">Play Console Help</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Google Play Long Description</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Description for your app’s listing on Google Play. The best descriptions are
            concise, informative, and highlight the main features of your app. Max 4,000
            characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">App Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">App icon name on the device. This name is different from the Google Play name.
            Max 30 characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Google Play Short Description</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Short summary of your app that displays under your app name throughout the Google
            Play in OS 11 and later. Max 80 characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Privacy Policy URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Valid URL with the privacy policy for your app. This URL shows up in the Google
            Play listing. The URL must begin with https://.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Contact Email Address</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Valid email address for support information for your app. This email address
            shows up on the Google Play listing. </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>Experience Builder Site Info</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Production Site URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">
            <p>URL of an active Lightning Experience Cloud site from which you want to create a
              Mobile Publisher app. You can create up to five Android Mobile Publisher apps per org.
            </p>
            <p style="margin-bottom:0;">Mobile Publisher for Experience Cloud doesn’t support redirecting a site’s custom
              domain to another custom domain. In the <a href="https://help.salesforce.com/s/articleView?id=platform.sites_creating_and_editing_sites.htm&amp;language=en_US" target="_blank">site’s settings</a>, make sure that
              <strong class="uicontrol">Redirect to custom domain</strong> is not selected.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Sandbox Site URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">
            <p>Optional. URL of the sandbox site. Use the sandbox site if you want a test
              environment, either for your own testing or for Google reviewers. </p>
            <p style="margin-bottom:0;" dir="ltr">For
              information about how to switch between the sandbox and production environments, see
              <a href="https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_test_commun_android.htm&amp;release=264.0.0&amp;type=5" title="You can quickly switch between testing Production, Sandbox, and Custom Experience Cloud sites for both iOS and Android.">Switch Between
                Testing Modes in the Experience Cloud App</a>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>Beta Tester Information</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Email Addresses</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Email addresses of beta testers, comma-separated. Your beta testers receive an
            email when the beta version of your app is ready to test. Beta testers need a Gmail or
            Google Workspace account.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>Allowlist Custom URL Schemes</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Add Custom URL Scheme</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">
            <p>Click to add a custom URL scheme that allows deep linking from this app to the
              target app. You can add up to 5 deep links.</p>
            <div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png" alt="Important"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span>
                    <p>If your app uses custom URI schemes to open external native apps (such as
                      <kbd>kotak://</kbd>, <kbd>ibl://</kbd>, or
                      <kbd>myapp://</kbd>), add each scheme here. Links that
                      aren’t added fail with <code>ERR_UNKNOWN_URL_SCHEME</code> because
                      the in-app WebView and browser can’t handle non-HTTP/HTTPS schemes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>URL Management</strong>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Android now validates both the domain and the specific Experience Cloud site
                  path when determining whether a URL belongs to your site, matching iOS behavior. For
                  example, in
                  <kbd>https://capricornjuices.my.site.com/capricornjuices/s/</kbd>, the
                  domain is <kbd>https://capricornjuices.my.site.com</kbd> and the site
                  path is <kbd>capricornjuices/s/</kbd>. This prevents links to external
                  sites on the same domain from being incorrectly opened within the app. URLs not
                  configured in URL Management now follow a unified precedence model across Android
                  and iOS. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_url_manage.htm&amp;release=264.0.0&amp;type=5" title="In your app’s Setup for Mobile Publisher project, use the URL Management section to configure how URLs open from your Mobile Publisher for Experience Cloud app.">Manage How URLs Open from Your App</a> for
                  details.
                </div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">WebView URLs</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Optional. Comma-separated list of URLs to open in the webview (in-app). Max 30
            URLs.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">In-App Browser URLs</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Optional. Comma-separated list of URLs to open in the in-app browser. Max 30
            URLs.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">External Browser URLs</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Optional. Comma-separated list of URLs to open in an external browser. Max 30
            URLs.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">In App Shared Cookie Browser URLs</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Optional. Comma-separated list of URLs to open internally in a web browser that
            shares cookies with the main webview. Max 30 URLs.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>App Status Bar Color</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Color</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Background color of the status bar of the app. The color format is 6 HEX digits.
            Must start with #. See the Examples section for images.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>App Loading Screen</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Loading Screen Color</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Background color of the loading screen that displays when the app launches. The
            color format is 6 HEX digits. Must start with #. See the Examples section for
            images.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">
            <p>Loading Screen Images:</p>
            <ul>
              <li>856 x 768 pixels</li>

              <li>642 x 576 pixels</li>

              <li>428 x 384 pixels</li>

              <li>321 x 288 pixels</li>

              <li>214 x 192 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Images for the loading screen that displays when the app launches. 32-bit
            transparent PNG. See the Examples section for images.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>Icons</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">
            <p>Google Play Store Icon:</p>
            <ul>
              <li>512 x 512 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Shows in your app’s listing in Google Play. It has the same design as your mobile
            device icons. Refer to <a href="https://support.google.com/googleplay/android-developer/answer/1078870" target="_blank">Play Console Help</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">
            <p>Mobile Device Icons:</p>
            <ul>
              <li>192 x 192 pixels</li>

              <li>144 x 144 pixels</li>

              <li>96 x 96 pixels</li>

              <li>72 x 72 pixels</li>

              <li>48 x 48 pixels</li>

              <li>36 x 36 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">
            <p>Shows on the mobile device. These icons have the same design as your Google Play
              Store Icon. Refer to <a href="https://support.google.com/googleplay/android-developer/answer/1078870" target="_blank">Play Console Help</a>.</p>
            <p style="margin-bottom:0;">In some cases, such as with a cold launch, the mobile device icon displays before
              the loading screen image loads. Refer to <a href="https://developer.android.com/develop/ui/views/launch/splash-screen" target="_blank">Splash screens</a> in Android developer
              documentation.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Mobile Device Icons - Round</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">
            <p style="margin-bottom:0;">Optional. Enable to display a second set of mobile device icons on devices running
              Android version 7.1 and above. If you don’t provide these icons, these devices
              display the icons you used as the Mobile Device Icons. Refer to <a href="https://support.google.com/googleplay/android-developer/answer/1078870" target="_blank">Play Console Help</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">
            <p>Push Notification Icons:</p>
            <ul>
              <li>48 x 48 pixels</li>

              <li>36 x 36 pixels</li>

              <li>24 x 24 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">
            <p style="margin-bottom:0;">Push Notification Icons display in several areas on an Android mobile device.
              Notifications provide short, timely, and relevant information about your app when
              it’s not in use, and the icon you upload here is visible next to those
              notifications. Refer to <a href="https://support.google.com/googleplay/android-developer/answer/1078870" target="_blank">Play Console Help</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>Salesforce External Client App</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Displays when your users log in to your app for the first time, in the Allow
            Access page. Ideally, the name is the same as your Google Play Title. Max 40
            characters. English only. Refer to
            <a href="https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&amp;type=5&amp;language=en_US" target="_blank">Salesforce Help: External Client Apps</a>.
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">
            <p>Icon:</p>
            <ul>
              <li>128 x 128 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Shows when your users log in to your app for the first time, in the Allow Access
            screen. Ideally, it has the same design as your Mobile Device Icons. The order of
            screenshots in the Allow Access page reflects the order of the screenshots in the
            Mobile Publisher Android Setup page. PNG format and max 100 KB.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>Google Play Screenshots</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Screenshots</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">
            <p>One size screenshot for all versions of Android/Requirements:</p>
            <ul>
              <li> 24-bit PNG (no alpha)</li>

              <li>2–8 screenshots</li>

              <li>Minimum 320 pixels</li>

              <li>Maximum 3,840 pixels</li>

              <li>Maximum dimension of your screenshots can't be more than twice as long as the
                minimum dimension</li>

            </ul>
            <p>Refer to <a href="https://support.google.com/googleplay/android-developer/answer/1078870?hl=en" target="_blank">Play Console Help</a>.</p>
            <p style="margin-bottom:0;">If you don’t have access
              to your branded app to take screenshots, use the Publisher Playground
              app.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">
            <p>Tablet 7 inch (17.78 cm) Screenshots:</p>
            <ul>
              <li>320 x 3840 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">
            <p>One size screenshot for a 7 inch (17.78 cm) Android tablet. Max 8 screenshots.
              Refer to <a href="https://support.google.com/googleplay/android-developer/answer/1078870" target="_blank">Play Console Help</a>.</p>
            <p style="margin-bottom:0;">If you don’t have access
              to your branded app to take screenshots, use the Publisher Playground app.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">
            <p>Tablet 10 inch (25.4 cm) Screenshots:</p>
            <ul>
              <li>320 x 3840 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">
            <p>One size screenshot for a 10 inch (25.4 cm) Android tablet. Max 8 screenshots.
              Refer to <a href="https://support.google.com/googleplay/android-developer/answer/1078870" target="_blank">Play Console Help</a>.</p>
            <p style="margin-bottom:0;">If you don’t have access
              to your branded app to take screenshots, use the Publisher Playground
              app.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>Google Play Feature Graphic</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">
            <p>Feature Graphic:</p>
            <ul>
              <li>1024 x 500 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" id="branded_apps_prepare_assets_commun_app_android__entry_cgs_bgx_r5b" style="vertical-align:top;" headers="d18575e72 ">
            <p>Used when your app is featured anywhere within Google
              Play. Shows at the top of your app listing in Google Play. Requirements:</p>
            <ul>
              <li> 24-bit PNG (no alpha)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Promo Video URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">
            <p>Lets users know about current features of your app. Best Practices:</p>
            <ul>
              <li> Use an individual video's YouTube URL, not a YouTube playlist or channel
                URL</li>

              <li>Don't use an age-restricted video</li>

              <li>Use the full YouTube URL instead of a shortened URL. For example, use
                https://www.youtube.com/watch?v=yourvideoid instead of
                https://youtu.be/yourvideoid</li>

              <li>For full accessibility, add closed captions and descriptive audio to your
                video</li>

            </ul>
            <p style="margin-bottom:0;">Refer to <a href="https://support.google.com/googleplay/android-developer/answer/1078870?hl=en" target="_blank">Play Console Help</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d18575e69 d18575e72 ">
            <strong>Country Availability</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e69 ">Available in all countries</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d18575e72 ">Choose the countries where you want your app to be available. Default is all
            countries.</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note During standard Mobile Publisher submission, tablet and iPad screenshot fields are mandatory in Salesforce Setup. To skip uploading tablet or iPad screenshots in Setup, select the Binary Upload distribution method instead. For details on distribution options, see [App Distribution Methods](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_scope.htm&type=5&language=en_US).

Examples

![App Header Color and App Loading Screen example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/app_header_loading_android.png)
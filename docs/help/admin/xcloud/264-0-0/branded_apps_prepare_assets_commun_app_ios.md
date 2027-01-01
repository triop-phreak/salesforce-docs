---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97c14378bb3267c1a26a80d5931dba85935cedd7dd7598c64e5dfd1847954b1c
title: Prepare Your App’s Information for iOS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_prepare_assets_commun_app_ios.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_prepare_assets_commun_app_ios.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1be01972db8861e42d6b27626ee7aeb629d72deb98c5462421df7fa042d496c1
description: Apply your company’s branding to assets for a Mobile Publisher for Experience Cloud iOS app.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Prepare Your App’s Information for iOS

Apply your company’s branding to assets for a Mobile Publisher for Experience Cloud iOS app.

To brand your Experience Cloud app for iOS, provide these elements for your Mobile Publisher project.

- Image assets in PNG format.
- Screenshots captured by the Publisher Playground App. Don’t use a mobile browser for screenshots because it can lead to your app being rejected by Apple. See [Playground App for iOS](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_playground_ios.htm&release=264.0.0&type=5 "There are some additional steps to get the app installed and set up for testing on iOS.")
- Images and screenshots can’t include Alpha channels or transparencies. To remove the Alpha channel on a Mac device, use the Preview app to duplicate the image, deselect the Alpha option, and save the image.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_important.png)

Important Almost all Mobile Publisher apps were moved to the External Client App framework in the Summer '25 release. If your app is one of a few still using Connected Apps, [refer to the help documentation](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_overview.htm&type=5&language=en_US) for any customizations you need to make.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6510e63">Field</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6510e66">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">Product Details</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">App Store Default Language</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Choose the app listing language on App Store.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">App Store Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Must include the App Name. Choose a name that isn’t too similar to existing app
            names. Max 30 characters. Refer to <a href="https://developer.apple.com/app-store/product-page/" target="_blank">App Store Help</a>.</td>

        </tr>

        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">App Store Description</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>Description for your app’s listing on the App Store. The best descriptions are
              concise, informative, and highlight the main features of your app. Max 4,000
              characters.</p>
            <p style="margin-bottom:0;">If your app uses the Fully Managed distribution method, emojis aren’t
              supported in the App Store description.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">App Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">App icon name on the device. This name is different from the App Store name. Max
            30 characters. Refer to <a href="https://developer.apple.com/app-store/review/guidelines/" target="_blank">App Store Review Guidelines</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">App Store Subtitle</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Optional. One line summary of your app that displays under your app name
            throughout the App Store in iOS 11 and later. Max 30 characters.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">App Store Promotional Text</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>Optional. Informs users know about current features. The text appears at the top
              of the app description in the App Store. Max 170 characters.</p>
            <p style="margin-bottom:0;">If your app uses the
              Fully Managed distribution method, emojis aren’t supported in the App Store
              promotional text.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">Privacy Policy URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>Valid URL with the privacy policy for your app. This URL appears in the App Store
              listing.</p>
            <p style="margin-bottom:0;">URL must begin with https://.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">App Store Support URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Valid URL with support information for your app. This URL appears on the App
            Store listing. If you leave this field blank, it defaults to the standard Salesforce
            Support URL.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">App Store Marketing URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Valid URL with marketing information for your app. This URL appears on the App
            Store listing. If you leave this field blank, it defaults to the standard Salesforce
            Marketing URL.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>Experience Builder Site Info</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">Production Site URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>URL of an active Lightning Experience Cloud site that you want to create a Mobile
              Publisher app from. You can create up to five iOS Mobile Publisher apps per
              org.</p>
            <p style="margin-bottom:0;">Mobile Publisher for Experience Cloud doesn’t support redirecting a site’s
              custom domain to another custom domain. In the <a href="https://help.salesforce.com/s/articleView?id=platform.sites_creating_and_editing_sites.htm&amp;language=en_US" target="_blank">site’s settings</a>, make sure that
              <strong class="uicontrol">Redirect to custom domain</strong> is not selected.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">Sandbox Site URL</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>Optional. URL of the sandbox. Use the sandbox for your testing or for Apple
              reviewers. </p>
            <p style="margin-bottom:0;" dir="ltr">For information about how to switch between the sandbox and
              production environments, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.s1_branded_apps_test_commun_android.htm&amp;release=264.0.0&amp;type=5" title="You can quickly switch between testing Production, Sandbox, and Custom Experience Cloud sites for both iOS and Android.">Switch Between Testing Modes in the
                Experience Cloud App</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>Beta Tester Information</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">Email Addresses</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Email addresses of beta testers, comma-separated. Your beta testers receive an
            email when the beta version of your app is ready to test. Max 50 email
            addresses.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>Allowlist Custom URL Schemes</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">Add Custom URL Scheme</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>Click to add a custom URL scheme that allows deep linking from this app to the
              target app. You can add up to five deep links.</p>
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
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>URL Management</strong>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
              <div class="slds-media slds-media_responsive">
                <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png" alt="Note"></span></div>
                <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> iOS and Android follow the same URL handling precedence model for login
                  interception, in-app interception, and component events. For details, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_url_manage.htm&amp;release=264.0.0&amp;type=5" title="In your app’s Setup for Mobile Publisher project, use the URL Management section to configure how URLs open from your Mobile Publisher for Experience Cloud app.">Manage How URLs Open from Your App</a>.</div>
              </div>
            </div>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">WebView URLs</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Optional. Comma-separated list of URLs to open in the webview (in-app). Max 30
            URLs.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">In-App Browser URLs</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Optional. Comma-separated list of URLs to open in the in-app browser. Max 30
            URLs.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">External Browser URLs</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Optional. Comma-separated list of URLs to open in an external browser. Max 30
            URLs.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">In App Shared Cookie Browser URLs</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Optional. Comma-separated list of URLs to open internally in a web browser that
            shares cookies with the main webview. Max 30 URLs.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>App Header Color</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">Color</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Background color for the header of the app. Color format is six HEX digits. Must
            start with #. See the Examples section for images.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>App Loading Screen</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">Loading Screen Color</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Background color for the loading screen that appears when the app launches. Color
            format is six HEX digits. Must start with #. See the Examples section for
            images.</td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">
            <p>Loading Screen Images:</p>
            <ul>
              <li>690 x 840 pixels</li>

              <li>460 x 560 pixels</li>

              <li>230 x 280 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Images for the loading screen that appears when the app launches. 32-bit
            transparent PNG. Use images with the same design at different sizes. See the Examples
            section for images.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>Icons</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">
            <p>App Store Icon:</p>
            <ul>
              <li>1024 x 1024 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>Shows in your app’s listing in the App Store. It has the same design as your
              mobile device icons. Requirements:</p>
            <ul>
              <li>Flattened PNG format</li>

              <li>Square icon corners</li>

              <li>No transparency or alpha channel</li>

              <li>Minimum 72 DPI resolution</li>

              <li>RGB color space</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">
            <p>Mobile Device Icons:</p>
            <ul>
              <li>180 x 180 pixels</li>

              <li>167 x 167 pixels</li>

              <li>152 x 152 pixels</li>

              <li>120 x 120 pixels</li>

              <li>87 x 87 pixels</li>

              <li>80 x 80 pixels</li>

              <li>76 x 76 pixels</li>

              <li>60 x 60 pixels</li>

              <li>58 x 58 pixels</li>

              <li>40 x 40 pixels</li>

              <li>29 x 29 pixels</li>

              <li>20 x 20 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>Shows on the mobile device. These icons have the same design as your App Store
              Icon. Requirements:</p>
            <ul>
              <li>Flattened PNG format</li>

              <li>Square icon corners</li>

              <li>No transparency or alpha channel</li>

              <li>Minimum 72 DPI resolution</li>

              <li>RGB color space</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>Salesforce External Client App</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">Name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Appears when your users log in to your app for the first time, in the Allow
            Access screen. Ideally, the name is the same as your App Store Name. Max 40
            characters. English only. Refer to
            <a href="https://help.salesforce.com/s/articleView?id=xcloud.external_client_apps.htm&amp;type=5&amp;language=en_US" target="_blank">Salesforce Help: External Client Apps</a>.
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">
            <p>Icon:</p>
            <ul>
              <li>128 x 128 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Appears when your users log in to your app for the first time, in the Allow
            Access screen. Ideally, it has the same design as your Mobile Device Icons. The
            corners of the icon aren’t rounded automatically. Apply rounded corners to the icon
            manually. PNG format and max 100 KB. </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>App Store Screenshots</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">
            <p>iPhone 6.7” Screenshots:</p>
            <ul>
              <li>1290 x 2796 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <ul>
              <li>Use screenshots of your app’s user experience. Don't use screenshots of your
                logo or loading screen. </li>

              <li>Upload screenshots as they are, with no modifications. The rounded corners are
                automatically applied after the screenshots are upload.</li>

              <li>If you add text descriptions to your screenshots, keep text away from the
                corners to avoid cropping.</li>

              <li>Leave the home indicator in the screenshot, if it’s visible.</li>

              <li>Avoid placing screenshots within a hardware device image.</li>

              <li>The order of screenshots in the App Store listing reflects the order of the
                screenshots in the Mobile Publisher iOS Setup page.</li>

            </ul>
            <p>Requirements:</p>
            <ul>
              <li>6.7 inch (17.01 cm) display screenshots</li>

              <li>Flattened PNG format</li>

              <li>No transparency or alpha channel</li>

              <li>Minimum 72 DPI resolution</li>

              <li>RGB color space</li>

              <li>Max five screenshots</li>

            </ul>
            <p style="margin-bottom:0;">Refer to <a href="https://developer.apple.com/ios/submit/" target="_blank">Submit your iOS apps to the App Store</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">
            <p>iPhone 6.5” Screenshots:</p>
            <ul>
              <li>1242 x 2688 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <ul>
              <li>Use screenshots of your app’s user experience. Don’t use screenshots of your
                logo or loading screen. </li>

              <li>Upload screenshots as they are, with no modifications. The rounded corners are
                automatically applied after the screenshots are upload.</li>

              <li>If you add text descriptions to your screenshots, keep text away from the
                corners to avoid cropping.</li>

              <li>Leave the home indicator in the screenshot, if it’s visible.</li>

              <li>Avoid placing screenshots within a hardware device image.</li>

              <li>The order of screenshots in the App Store listing reflects the order of the
                screenshots in the Mobile Publisher iOS Setup page.</li>

            </ul>
            <p>Requirements:</p>
            <ul>
              <li>6.5 inch (16.5 cm) display screenshots</li>

              <li>Flattened PNG format</li>

              <li>No transparency or alpha channel</li>

              <li>Minimum 72 DPI resolution</li>

              <li>RGB color space</li>

              <li>Max five screenshots</li>

            </ul>
            <p style="margin-bottom:0;">Refer to <a href="https://developer.apple.com/ios/submit/" target="_blank">Submit your iOS apps to the App Store</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">
            <p>iPhone 5.5” Screenshots:</p>
            <ul>
              <li>1242 x 2208 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>Requirements:</p>
            <ul>
              <li>5.5 inch (14 cm) display screenshots</li>

              <li>Flattened PNG format</li>

              <li>No transparency or alpha channel</li>

              <li>Minimum 72 DPI resolution</li>

              <li>RGB color space</li>

              <li>Max five screenshots</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">
            <p>iPad Screenshots:</p>
            <ul>
              <li>Portrait: 2048 x 2732 pixels</li>

              <li>Landscape: 2732 x 2048 pixels</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>Requirements:</p>
            <ul>
              <li>12.9 inch (33 cm) display screenshots</li>

              <li>Flattened PNG format</li>

              <li>No transparency or alpha channel</li>

              <li>Minimum 72 DPI resolution</li>

              <li>RGB color space</li>

              <li>Max five screenshots</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>iPad</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">iPad Opt In</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">Your app can run on iPad by default. Opting in ensures that your app properly
            scales to iPad screen sizes.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d6510e63 d6510e66 ">
            <strong>Country Availability</strong>
          </td>

        </tr>
        <tr class="">
          <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e63 ">Available in all countries</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6510e66 ">
            <p>Select the countries where you want your app to be available. Default is all
              countries. </p>
            <p style="margin-bottom:0;">If the countries that you select include China, you must obtain an
              Internet Content Provider (ICP) Filing Number for your app. For more information,
              see the “Availability in China mainland” section of <a href="https://developer.apple.com/help/app-store-connect/reference/app-information" target="_blank">App information</a> in <em>App Store Connect
                Help</em>.</p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note During standard Mobile Publisher submission, tablet and iPad screenshot fields are mandatory in Salesforce Setup. To skip uploading tablet or iPad screenshots in Setup, select the Binary Upload distribution method instead. For details on distribution options, see [App Distribution Methods](https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_distribution_scope.htm&type=5&language=en_US).

Examples

![Header color](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/mys1_branded_apps_header_color.png)
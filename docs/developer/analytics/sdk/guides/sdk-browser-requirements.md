---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9af8b20ce198da1d9ceca46a0d65837cacb8c317daeaa7eb426b0ad2b9d8fbb
title: Browser Requirements for Tableau Next Embedding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/guides/sdk-browser-requirements.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/guide/sdk-browser-requirements.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0630c2215fe01df624406791fc8cf5a278d39e8b0e83c1b1c3776d76620c4e3e
products:
  - Tableau Next
---
# Browser Requirements for Tableau Next Embedding

The Embedded SDK supports these web browsers.
- Google Chrome™ (latest stable version)
- Mozilla® Firefox® (latest stable version)
- Microsoft® Edge (latest stable version)
- Apple® Safari® (latest stable version)

For embedding to work as expected in these browsers, ensure your browser has the correct settings

## Google Chrome 

To render embedded Tableau Next components in Chrome browsers successfully, users must enable use of third-party cookies.
1.  On your device, launch the Chrome browser.
2.  Click the customize menu icon ![Chrome browser menu icon.](https://developer.salesforce.com/docs/media/sdk/chrome_menu_icon.png '{"class": "image-icon-lg"}') in the top-right corner of the browser window.
3.  Select **Settings**, then select **Privacy and security** in the left-hand menu.
4.  Click **Third-party cookies** and enable **Allow third-party cookies**.
      ![Google Chrome browser settings to enable third-party cookies.](https://developer.salesforce.com/docs/media/sdk/chrome_settings.png '{"class": "image-lg"}')   

5.  Changes are saved automatically.

## Mozilla Firefox

To render embedded Tableau Next components in Firefox browsers successfully, users must enable use of third-party cookies.
1. On your device, launch the Firefox browser.
2. Click the app menu icon ![Firefox browser app menu icon.](https://developer.salesforce.com/docs/media/sdk/firefox_app_icon.png '{"class": "image-icon-lg"}') in the top-right corner of the browser window.
3. Select **Settings**, then select **Privacy & Security** in the left-hand menu.
4. Under **Enhanced Tracking Protection**, select **Custom**.
5. Disable **Cookies** to allow third-party cookies.
    ![Mozilla Firefox browser settings to enable third-party cookies.](https://developer.salesforce.com/docs/media/sdk/firefox_settings.png '{"class": "image-lg"}')  

6. Changes are saved automatically.

## Microsoft Edge 

To render embedded Tableau Next components in Edge browsers successfully, users must update the tracking prevention settings.
1.  On your device, launch the Edge browser.
2.  Click the menu icon ![Chrome browser menu icon.](https://developer.salesforce.com/docs/media/sdk/chrome_menu_icon.png '{"class": "image-icon-lg"}') in the top-right corner of the browser window.
3.  Select **Settings**, then select **Private, Search, and Services** in the left-hand menu.
4.  In the Tracking prevention section, select the **Basic** option.
      ![Microsoft Edge browser settings for basic tracking prevention.](https://developer.salesforce.com/docs/media/sdk/ms_edge_settings.png '{"class": "image-lg"}')

5.  Restart the browser to ensure the updated settings are applied properly.

## Apple Safari

To render embedded Tableau Next components in Safari browsers successfully, users must update the cross-site tracking setting.
1. On your device, launch the Safari browser.
2. From the Safari menu, select **Settings**.
3. Select **Privacy**.
4. Disable **Prevent cross-site tracking**.
  ![Apple Safari browser privacy settings for cross-site tracking.](https://developer.salesforce.com/docs/media/sdk/safari_settings.png '{"class": "image-lg"}')

5. Changes are saved automatically.
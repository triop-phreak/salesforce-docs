---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad9c9ac90468e1ec02a4d3f8e49e0b978850b4a503ec30d1e810179db6150781
title: Make the App Launcher the Default Landing Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/identity_app_launcher_landing_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.identity_app_launcher_landing_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d87ddbc5faa027daa35d0f72961fbb1351c4a6c09cc9f209e6520e723920ce53
description: Make it easy for your Salesforce Identity users to access what they need by presenting the redesigned App Launcher as the default landing page when they log in to Salesforce.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Make the App Launcher the Default Landing Page

Make it easy for your Salesforce Identity users to access what they need by presenting the redesigned App Launcher as the default landing page when they log in to Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/images/icon_note.png)

Note These steps work in Lightning Experience. If you see the App Launcher icon (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/app_launcher_icon.png)) on the left side of the navigation bar at the top of your screen, you're in Lightning Experience. If not, you're in Salesforce Classic.

1. From Setup, enter App Manager in the Quick Find box, then select **App Manager**.
2. Click **New Lightning App** and walk through the New Lightning App wizard.
    
    Add only the App Launcher tab to Selected Items.
3. Make the App Launcher the default when users log in for the first time.
    1. From Setup, enter Profiles in the Quick Find box, then select **Profiles**.
    2. Select a profile and scroll to the Custom App Settings section.
    3. Select **Default** next to the Lightning app.
4. Log out and log in again.
    
    The new Lightning app appears in the navigation bar and App Launcher.
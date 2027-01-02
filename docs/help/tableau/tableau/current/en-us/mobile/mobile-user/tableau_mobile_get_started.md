---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fba8d7262cf1f9b62765480385ad6515bc60768e1fde4ea76ba9e7108c6cb39f
title: Get Started with Tableau Mobile
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36db9bb789e6ea33fdc3ee584b4bd085567c232e35dea5aa53e25409defe47c5
description: "Tip: Want to deploy Tableau Mobile for your organization? See the Tableau Mobile Deployment Guide"
---
[Skip to main content](#main-content)

# Get Started with Tableau Mobile

> [!TIP]
> 
> Want to deploy Tableau Mobile for your organization? See the [Tableau Mobile Deployment Guide](https://help.tableau.com/current/mobile/mobile-admin/en-us/admin_mobile_intro.htm).

## Release notes

### Added December 2026

#### Find content faster with improved search

When you search on Tableau Mobile, the search results are now ranked by keyword and semantic matching to show the most relevant results first. This improvement aligns Tableau Mobile search with the results that you get when searching the Tableau Cloud or Tableau Server website.

### Added October 2026

#### Control Tableau Mobile with your voice

You can now use voice commands to navigate Tableau content and check notifications and alerts. These commands are currently available for iOS only. To use these commands, first turn on VoiceOver for iOS. For the complete list of voice commands, see [Navigate using voice commands (iOS only)](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_explore.htm#voice).

**Warning:** Upgrading to iOS 27 might prevent you from being able to sign in to Tableau Server or Tableau Cloud. For more information, see [Tableau Mobile sign-in may fail on iOS 27](https://help.salesforce.com/s/articleView?id=005460854&type=1).

### Added August 2026

#### Understand metric charts with screen reader summaries

With the AI Summaries for Screen Readers setting, Tableau Mobile uses the AI capabilities on your device to generate a description of the sparkline charts for Tableau Pulse metrics. The description includes key details about the chart’s visual elements so that you can understand your data while using VoiceOver on iOS or TalkBack on Android. None of your data is sent to the AI provider. These descriptions are encrypted and stored securely on your device. To learn how to adjust the settings for Tableau Mobile, see [Change settings or switch sites](#Change).

#### Prepare for the Tableau Mobile for Workspace ONE app retirement

The Tableau Mobile for Workspace ONE app for mobile application management systems is being retired. If you are using the Tableau Mobile for Workspace ONE app, contact your administrator for help transitioning to a different app. For more information about the app retirement, see [Deploy the app with mobile application management](https://help.tableau.com/current/mobile/mobile-admin/en-us/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management).

### Added July 2026

#### See your metrics in dark mode

The Tableau Pulse tab now uses the theme that you have set for Tableau Mobile. You can change your theme in the Tableau Mobile settings.

1. Select the menu icon (☰) in the upper-left corner of the screen.
2. Select Settings.
3. Under Theme, select Dark mode.

![Pulse tab with metrics in dark mode](/tableau/current/en-us/mobile/mobile-user/en-us/Img/pulse_dark_mode_mobile.png)

#### Investigate data details

You can now access data details on Tableau Mobile. Data details contain information about the data source and fields used by a view, as well as usage information for that view. To access data details, on a view, select the Actions (⋯) menu, then select View Data Details.

Data details are part of Tableau Catalog. To view data details, your Tableau license must include Data Management, and your admin must turn on Tableau Catalog for your site. For more information, see [About Tableau Catalog](https://help.tableau.com/current/online/en-us/dm_catalog_overview.htm).

![Data details menu option on a dashboard](/tableau/current/en-us/mobile/mobile-user/en-us/Img/mobile_data_details1.png) ![Data details showing views of the sheet ](/tableau/current/en-us/mobile/mobile-user/en-us/Img/mobile_data_details2.png)

#### Sync your metrics when your device is locked (iOS only)

Turn on the new Tableau Mobile setting for System Access to allow the Pulse metric widget to sync with your data even when your device is locked. If you don’t turn on this setting, the widget can sync only when your device is unlocked. For more information about the widget, see [Configure the Tableau widget to show metrics on your home screen](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_interact.htm#widget).

Administrators can enforce this setting with the `DisableSystemAccessWhenLocked` AppConfig setting. For more information, see [Customize Tableau Mobile with AppConfig](https://help.tableau.com/current/mobile/mobile-admin/en-us/admin_mobile_ace.htm).

This setting is for iOS devices. Android devices can sync with your data when locked without any additional configuration.

1. Select the menu icon (☰) in the upper-left corner of the screen.
2. Select Widget Options.
3. Select the settings icon in the upper-right corner of the screen.
4. Turn on the System Access toggle.

![System access setting on the widget settings screen](/tableau/current/en-us/mobile/mobile-user/en-us/Img/mobile_system_access.png)

### Added May 2026

#### Swipe between sheets in a workbook

On a workbook that has multiple sheets, you can now use three fingers to swipe between the sheets. If you want to switch to a specific sheet, you can still use the views icon in the header to select that sheet.

![Swiping between sheets in the Superstore workbook](/tableau/current/en-us/mobile/mobile-user/en-us/Img/mobile_switch_sheets.gif)

### Added April 2026

#### Monitor Pulse metrics on your home screen

To keep a closer eye on your favorite Pulse metrics, add the Tableau widget to your home screen. For the widget to show Pulse metrics, you’ll need to add metrics as favorites and adjust app settings so that the widget can access your data. To learn how to configure settings and select metrics for the widget, see [Configure the Tableau widget to show metrics on your home screen](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_interact.htm#widget).

![Widget showing metrics for talk time and wait](/tableau/current/en-us/mobile/mobile-user/en-us/Img/pulse_mobile_widget.png)

### Added January 2026

#### Turn off alerts for a metric

You receive an alert when a metric that you're following crosses into an unfavorable threshold range or has a new unfavorable trend. If you don't want to receive alerts for a specific metric, turn off alerts for that metric. To turn off alerts, select the actions (⋯) menu for that metric, then select Turn Off Alerts. Or swipe left on an alert, then select Turn Off.

![Swipe left to turn off alert](/tableau/current/en-us/mobile/mobile-user/en-us/Img/pulse_mobile_turn_off_alert.png)

To see a list of the metrics that you’ve turned off alerts for, select the alerts icon in the upper-right corner of the Pulse home screen, then select the Alerts Off tab. If you decide that you want to receive alerts again, swipe left on a metric, then select Turn On.

### Added in November 2025

#### Receive push notifications for important changes to your metrics

Tableau Mobile now sends you alerts as push notifications when it detects unfavorable changes to the metrics that you follow. These alerts include when a metric crosses into an unfavorable threshold range and when a new unfavorable trend is detected. Tap on an alert to learn more about these changes to your data.

![Mobile notification for unfavorable trend](/tableau/current/en-us/mobile/mobile-user/en-us/Img/pulse_mobile_push_notification.png)

To receive push notifications, you must turn on notifications for the Tableau app on your device. You receive these notifications even if the Tableau Mobile app is closed, as long as you have notifications turned on. If you have an Android device, when you install the Tableau app, these notifications are turned off by default.

##### Turn on notifications on Android

1. On your Android device, navigate to Settings > Notifications > App notifications.
2. From the menu, select All apps.
3. Select Tableau.
4. Under notification categories, select Show unused categories.
5. Select Other.
6. Make sure that the Tableau Pulse toggle is on.

##### Turn on notifications on iOS

1. On your iOS device, navigate to Settings > Notifications.
2. Select Tableau.
3. Make sure that the Allow Notifications toggle is on.

### Added in August 2025

#### Explore Tableau Pulse recommendations

Check the Recommendations for You section on the Pulse tab to explore trending metrics. Selecting the recommendations header takes you to a screen with more recommendations. On sites with a Tableau+ license edition, you also see recommended questions to ask with Enhanced Q&A. For information about the visibility of these recommendations, see [Hide and show Tableau Pulse recommendations](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_interact.htm#pulse-recommendations).

![Tableau Pulse metric recommendations](/tableau/current/en-us/mobile/mobile-user/en-us/Img/pulse_mobile_recommendations.png)

#### Easily access visualizations connected to Snowflake

For visualizations that prompt you to connect to a Snowflake data source, Tableau Mobile now handles the authentication in the app, so you don’t need to open a browser to authenticate. For information about setting up a Snowflake connection, see [Configure OAuth for Snowflake Connections](https://help.tableau.com/current/pro/desktop/en-us/snowflake_oauth.htm).

### Added in May 2025

#### Add and remove metric followers

You can now manage followers for metrics on the Pulse tab in Tableau Mobile. Previously, you could follow or unfollow metrics yourself, but you couldn’t add others as followers.

When you change the filters on an existing Tableau Pulse metric, you create a new metric with that set of filters if one doesn’t already exist. The followers from the previous metric don’t carry over. Add followers so that others can track the new metric. For more information, see [Manage followers](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_interact.htm#followers).

### Added in April 2025

#### Mute metrics from your insight summary

Tableau Pulse displays an insight summary at the top of the tab, highlighting key insights from the metrics that you follow. If you don’t want Tableau Pulse to include information about specific metrics in this summary, you can mute those metrics. The muted metrics still appear in your followed metrics section and in digests, and you can unmute them at any time.

To mute a metric, on the Tableau Pulse tab, tap the actions (...) menu for the metric, then select Mute from Insight Summary. The metric will be muted the next time the insight summary refreshes. This change applies to the insight summaries in your email and Slack digests as well as the summaries shown on Tableau Mobile and Tableau Cloud. For more information, see [Customize your home page and digests.](https://help.tableau.com/current/online/en-us/pulse_explore_metrics.htm#Grouping)

![Mute metric option](/tableau/current/en-us/mobile/mobile-user/en-us/Img/pulse_mobile_muting.png)

#### Adjust filters for metrics

You can now filter by dimension on Tableau Pulse metrics. Previously, you could view these filters on Tableau Mobile, but you couldn’t adjust them. For more information, see [Adjust filters for metrics](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_interact.htm#time-filter).

![Adjusting metric filters](/tableau/current/en-us/mobile/mobile-user/en-us/Img/pulse_mobile_filters.png)

### Added in March 2025

#### Get alerts for new unfavorable trends

If Tableau Pulse detects a new unfavorable trend in the data for a metric that you follow, you receive a notification on your mobile device. For more information, see [Get Alerts About Tableau Pulse Insights](https://help.tableau.com/current/online/en-us/pulse_alerts.htm).

![Tableau Pulse new unfavorable trend notification](/tableau/current/en-us/mobile/mobile-user/en-us/Img/pulse_mobile_alert.png)

#### Discover more insights with enhanced Q&A (Tableau+, English language only)

Enhanced Q&A (Discover) makes it easier to discover insights across groups of business-critical metrics, and then dig deeper on the Discover page. Because it is powered by AI in Tableau, you can ask questions in your own words to get answers about your data.

When metrics in Tableau Pulse are grouped by data source, definition, or time range, Discover uses a statistical algorithm to look across grouped metrics and surface insights that are relevant, interesting, and worth investigating.

Enhanced Q&A is available as a Tableau+ premium feature. To access Enhanced Q&A on Tableau Mobile, select Explore More on a group of metrics. For more information, see [Ask Questions and Discover Insights in Tableau Pulse](https://help.tableau.com/current/online/en-us/pulse_ask_discover_qa.htm).

![Tableau Pulse enhanced Q and A](/tableau/current/en-us/mobile/mobile-user/en-us/Img/pulse_mobile_discover.png)

### Added in December 2024

#### See more Pulse metrics on your phone

A revamped layout for the Pulse tab displays more metrics on the screen so you can quickly get an overview of your data. This compact layout is available for phones.

![Tableau Mobile Pulse tab showing 5 metrics](/tableau/current/en-us/mobile/mobile-user/en-us/Img/pulse_mobile_home_revamp_multi_metrics.png)

### Added in October 2024

#### Switch between Tableau Cloud sites

The site switcher is now available for users who are members of multiple Tableau Cloud sites. To learn how to switch sites, see [Change settings or switch sites](#Change). To learn how to facilitate switching between the sites you administer, see [Make it easy for users to switch sites on Tableau Cloud](https://help.tableau.com/current/mobile/mobile-admin/en-us/admin_mobile_sso.htm#switch).

### Added in September 2024

#### Customize the Pulse tab (Tableau+ only)

You can now customize the Pulse tab by sorting and grouping metrics to easily find those that are most important to you. For more information, see [Customize the Pulse tab](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_interact.htm#sort).

### Added in July 2024

#### Set Pulse as your start page

You can now set the Pulse, Explore, or Home tab to be your start page in Tableau Mobile. For more information, see [Set your start page](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_explore.htm#start).

#### Change the time filter on metrics

When viewing a metric that you follow, you can now adjust the time filter to see data from different periods. For more information, see [Adjust filters for metrics](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_interact.htm#time-filter).

### Added in June 2024

#### Tableau Pulse reminder

Ever forget to check your data? Tableau Mobile now sends a reminder when you haven't recently opened Tableau Pulse, so you never miss an insight. You can turn this reminder on or off by adjusting your device's notification settings for Tableau Mobile.

Added in March 2024

#### Track you data and discover insights with Tableau Pulse

Tableau Pulse is now available for all Tableau Cloud sites. On Tableau Mobile, you'll see the Tableau Pulse metrics that you follow, giving you access to personalized insights when you're on the go. For more information, see [Stay up to date with your Tableau Pulse metrics](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_interact.htm#pulse). Note that to access Tableau Pulse on Tableau Mobile, your admin needs to turn on Tableau Pulse for your site.

Added in January 2024

#### Try the Tableau Pulse beta

Tableau Pulse is now available in beta for Tableau Mobile. With Tableau Pulse, you can track the metrics you follow, discover insights, and get answers to questions about your data. For more information, see [Stay up to date with your Tableau Pulse metrics](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_interact.htm#pulse).

Added in March 2023

#### Change your theme to dark mode

We've added a new dark mode theme to Tableau Mobile. To turn on dark mode, select Settings > Theme. Pick from the system default, which will respect your preference for dark mode if set at the system level, light mode, and dark mode.

![Theme settings](/tableau/current/en-us/mobile/mobile-user/en-us/Img/mobile_dark_mode.png)

#### Interact with underlying data

When you view the underlying data for a visualization in Tableau Mobile, you now get an interactive table that you can filter by field. To view the underlying data, from the actions (…) menu on a view, select Download > Data.

The options for View Data on Tableau Mobile are the same as those for Tableau Cloud or Tableau Server but optimized for a mobile screen. You must be connected to Tableau Cloud or Tableau Server version 2023.1 or later to see the new View Data experience. For information about the data shown by View Data and how to customize it, see [View Underlying Data](https://help.tableau.com/current/pro/desktop/en-us/inspectdata_viewdata.htm).

Added in October 2022

#### A faster way to open links

Now, when you open a link to a view or metric, you will automatically get the option to sign in to the relevant site before being taken to the content. Previously, if you weren't signed in, you would see an error and needed to manually sign in to the site. For more information, see [Open external links to views and metrics](https://help.tableau.com/current/mobile/mobile-user/en-us/tableau_mobile_interact.htm#deep-links).

## About Tableau Mobile

Tableau Mobile is the companion app for Tableau Cloud and Tableau Server, giving you access to your Tableau site when you're on the go. Available for Android and iOS, Tableau Mobile lets you interact with the content on your site and discover data insights, even if you’re offline.

![Mobile home screen](/tableau/current/en-us/mobile/mobile-user/en-us/Img/mobile_home.png)

Tableau Mobile is for viewing visualizations but not for creating them. To create a visualization, use Tableau Cloud or Tableau Server in a web browser.

### Get Tableau Mobile

[![Get it on Google Play](https://help.tableau.com/tableau/current/en-us/mobile/mobile-user/en-us/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp) [![Download on the App Store](https://help.tableau.com/tableau/current/en-us/mobile/mobile-user/en-us/Img/mobile_app_store.png)](https://apps.apple.com/us/app/tableau-mobile/id434633927)

Check the [Tech Specs for Tableau Mobile](https://www.tableau.com/products/techspecs#mobile) to see operating system and Tableau version requirements.

## Sign in

To use Tableau Mobile, you must sign in to an account on either Tableau Server or Tableau Cloud. If you don't have an account, you can [sign up for a trial of Tableau Cloud](https://www.tableau.com/products/cloud-bi).

Before you sign in, make sure you're connected to your corporate VPN, if necessary. If you experience repeated trouble signing in, contact your Tableau administrator. The way you authenticate can vary based on your Tableau environment.

### Tableau Server versus Tableau Cloud

Using a web browser, visit your Tableau site. To determine whether you are using Tableau Server or Tableau Cloud, compare the URL in the address bar to the following examples.

- A site on Tableau Server: `https://my-server/#/site/my-site/home`
- A site on Tableau Cloud: `https://10az.online.tableau.com/#/site/my-site/home`

You can’t sign in to Tableau Public (https://public.tableau.com) with the Tableau Mobile app. However, you can visit the [Tableau Public website](https://public.tableau.com) using a mobile browser.

### Sign in to Tableau Server

1. In Tableau Mobile, select Get Started, if you don't see the Sign In screen.
2. In the Server URL field, enter the address of your Tableau Server. Begin with `https://` or `http://` and end before the `/#` symbol. For example, `https://my-server`.
    
    **Note:** If you omit `https://` or `http://` from your URL, Tableau Mobile will attempt only secure (HTTPS) connections.
    
    HTTP isn't used when you omit `http://`, because it lacks server verification and the ability to keep the communications confidential. If your server uses HTTP, you must enter `http://` at the beginning of your URL to connect to that server.
    
    You may also see a list of custom servers added by your administrator. Select one of these servers to sign in.
3. Select Connect to Server.
    
    You are taken to your server’s sign in screen. If you are unable to sign in, contact your Tableau administrator for assistance.

### Sign in to Tableau Cloud

1. In Tableau Mobile, select Get Started, if you don't see the Sign In screen.
2. Select Connect to Tableau Cloud.
3. You are taken to the Tableau Cloud sign in screen. If you are unable to sign in, contact your Tableau administrator for assistance.

## Change settings or switch sites

1. Select the menu icon in the upper-left corner of the screen.
2. Select Settings to change app defaults.
    
    ![Opening Tableau Mobile settings](/tableau/current/en-us/mobile/mobile-user/en-us/Img/tableau_mobile_settings.gif)
3. Select Switch site, then select the site to switch to. If the site you want to switch to isn't listed, select Sign Out, then sign in to the new site.
    
    ![Site Switch menu option](/tableau/current/en-us/mobile/mobile-user/en-us/Img/tableau_mobile_site_switch.png)
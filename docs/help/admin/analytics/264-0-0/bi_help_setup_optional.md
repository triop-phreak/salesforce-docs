---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2fc495ee0143b59599a3b21d78c045c4a377643fad14989e4ac3b97f2f316c7
title: Complete Setting Up the CRM Analytics Platform
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_help_setup_optional.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_optional.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb2bb34cec752dd4bc20845a22e8499d84c9d9665fced7a4ab66d109aa8a3696
description: After assigning permission sets with either basic or advanced setup, follow these optional procedures to enhance the CRM Analytics experience and fine-tune CRM Analytics access to Salesforce data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Complete Setting Up the CRM Analytics Platform

After assigning permission sets with either basic or advanced setup, follow these optional procedures to enhance the CRM Analytics experience and fine-tune CRM Analytics access to Salesforce data.

- **[Enable Previews for All Assets](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_preview_images_enable.htm&release=264.0.0&type=5)**  
    Make it easier for users to browse analytics assets in collections. Replace generic icons with preview thumbnails of your CRM Analytics contents and Lightning reports and dashboards, including those that have row-level security restrictions.
- **[Enable CRM Analytics for Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_communities_enable.htm&release=264.0.0&type=5)**  
    Securely share CRM Analytics apps with an Experience Cloud site partner and customer users.
- **[Enable Conversational Exploration](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_conversations_enable.htm&release=264.0.0&type=5)**  
    Quickly query and visualize data in guided, natural language conversations.
- **[Enable Direct Data in CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_direct_data_external_sources.htm&release=264.0.0&type=5)**  
    Run queries directly against external data sources with Direct Data.
- **[Enable the CRM Analytics REST API](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_rest_api_enable.htm&release=264.0.0&type=5)**  
    You can access CRM Analytics datasets and lenses programmatically using the CRM Analytics REST API. Selecting this option overrides the "APIEnabled" permission for individual users and gives all CRM Analytics users (including Experience Cloud sites users) access to the API.
- **[Enable Dashboard Views](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_enable_dashboard_views.htm&release=264.0.0&type=5)**  
    Enable this feature to allow each CRM Analytics user to create their own unique views of a dashboard. By default, this feature is enabled for your org. If the feature is disabled and you re-enable it, all previously created views are available.
- **[Enable Annotations on Dashboard Widgets](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_annotations_enable.htm&release=264.0.0&type=5)**  
    Annotate dashboard widgets with comments posted in the dashboard and in Chatter.
- **[Enable Unified Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_enable_unified_analytics.htm&release=264.0.0&type=5)**  
    Enable this feature to unify your reports and dashboards and CRM Analytics items on the Analytics tab in Salesforce and Analytics Studio.
- **[Enable CRM Analytics Watchlist](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_enable_watchlist.htm&release=264.0.0&type=5)**  
    Enable this feature to capture and track up to 20 KPIs across different dashboards, plus historical trending. No more switching between dashboards to see what has changed, and track your metrics all in one place.
- **[Enable Color Contrast](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_enable_color_contrast.htm&release=264.0.0&type=5)**  
    Add a clear distinction between adjacent chart segments or between chart segments and the dashboard background.
- **[Enable Downloading Data from CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_download_enable.htm&release=264.0.0&type=5)**  
    Enable users to download the results from lens explorations and dashboard widgets as Microsoft® Excel® (`.xls`) or comma-separated values (`.csv`) files. Enable users to subscribe to tables and receive email with the table data in attached `.csv` files.
- **[Secure Image Sharing and Downloading](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_secure_images_enable.htm&release=264.0.0&type=5)**  
    Control who shares dashboard and lens images to prevent users or profiles from sharing sensitive images. By default, all users can share images of lenses, dashboard widgets, and whole dashboards that contain your org’s data.
- **[Mark Downloaded Images and Exported Data as Confidential](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_download_confidentiality_message_enable.htm&release=264.0.0&type=5)**  
    Meet data compliance and regulatory requirements with the new confidentiality notice. Remind coworkers of data confidentiality with a notice that appears in the Download window and on all downloaded images and exported data.
- **[Enable Null Measure Handling in Orgs Created Before Spring ’17](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_enable_null_measures.htm&release=264.0.0&type=5)**  
    Use null measure handling to specify null as the default value for numeric columns in your recipes, dataflows, and CSV uploads. When another default value isn’t specified for a numeric column and null measure handling is enabled, CRM Analytics replaces a blank with a null value. If CRM Analytics was initially set up in your org after the Spring ’17 release, null measure handling is enabled and you can’t disable it.
- **[Open Salesforce Records from CRM Analytics dashboards in New Browser Tabs](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_open_records.htm&release=264.0.0&type=5)**  
    By default, selecting a Salesforce record action in a CRM Analytics dashboard opens the record in a new Lightning Experience tab. To change the default behavior, so that selecting an action opens the record in a new browser tab, enable this setting. The setting applies to dashboards in the CRM Analytics tab and dashboards embedded in Salesforce pages.
- **[Enable Custom Fiscal Year Support](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_inherit_custom_fiscal_year.htm&release=264.0.0&type=5)**  
    To inherit custom fiscal years in CRM Analytics, first enable the setup option for your org.
- **[Enable Data Manager (Legacy)](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_data_manager_legacy.htm&release=264.0.0&type=5)**  
    To update and create dataflows as you migrate them to data prep recipes, first enable Data Manager (Legacy).
- **[Enable Custom Time Zones](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_time_zone_support.htm&release=264.0.0&type=5)**  
    Time zone support lets you view time-specific data on dashboards in a time zone that you specify for your org. By default, Analytics datasets are in GMT. When you enable time zone support, Analytics converts date-time values in your datasets to the time zone selected. You can then create time zone enabled dashboards to display these converted date-time values.
- **[Disable Input Caching for Recipes](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_recipe_source_caching.htm&release=264.0.0&type=5)**  
    When you first run a recipe, Data Prep caches the input data, storing a copy of the source data in cached files, by default. To save time during subsequent recipe runs, Data Prep uses the cached data instead of extracting the same data again. To use input caching, the recipe must extract data from all fields in the source.
- **[Control Which Analytics Tab Users Access the Analytics Studio](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_control_studio_access.htm&release=264.0.0&type=5)**  
    Specify who can create apps and edit and delete datasets and dashboards by making Analytics Studio invisible to Analytics Tab users on a per profile basis. When you remove Analytics Studio visibility from a profile, Analytics tab users with the profile don’t see Analytics Studio in the App Launcher. They also don’t have the Open in Analytics Studio action in asset menus and dashboard headers.
- **[Connected App for CRM Analytics on Mobile](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_connected_app.htm&release=264.0.0&type=5)**  
    Install the CRM Analytics App Package to allow your mobile clients to easily connect to your org. This package contains the Connected App component that gives you control over who’s logging in and how your mobile clients share images and links.
- **[CRM Analytics Security Implementation Guide](https://help.salesforce.com/s/articleView?id=analytics.bi_security_implementation_guide.htm&release=264.0.0&type=5)**  
    CRM Analytics has different levels of security that your organization can implement to ensure that the right user has access to the right data.
- **[Salesforce Data Access in CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_security_salesforce_object_field_levels.htm&release=264.0.0&type=5)**  
    CRM Analytics requires access to Salesforce data when extracting the data and also when the data is used as part of row-level security. CRM Analytics gains access to Salesforce data based on permissions of two internal CRM Analytics users: Integration User and Security User.
- **[Set Up an Allowlist of Trusted Sites for Embedded CRM Analytics Dashboards](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_allowlist.htm&release=264.0.0&type=5)**  
    Specify your trusted sites in the CRM Analytics allowlist, you can include embedded CRM Analytics dashboards in websites and apps outside of Salesforce servers.
- **[CRM Analytics Encryption](https://help.salesforce.com/s/articleView?id=analytics.bi_analytics_encryption.htm&release=264.0.0&type=5)**  
    The CRM Analytics Encryption solution enhances security for Salesforce customers by extending encryption capabilities to the data at rest that is stored on the Salesforce file system.
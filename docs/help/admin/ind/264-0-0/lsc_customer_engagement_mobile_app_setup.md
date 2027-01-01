---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 629ce32087096c9a261f012295e83c4597ba8c83cf5cb1d16ef99a3061a4760a
title: Set Up the Life Sciences Cloud Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_mobile_app_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_app_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efeae3c8592c19a3f0487c9f5bef5f97e27f744a95162691d100b629e1bf62e5
description: Set up the Life Sciences Cloud mobile app to enable your field users to securely connect with healthcare professionals and organizations through their iPads. Field users can access and work with critical data, content (PDFs, HTML5, videos), reports, and smart summaries with or without an internet connection.
products:
  - Life Sciences
release: "264"
---
# Set Up the Life Sciences Cloud Mobile App

Set up the Life Sciences Cloud mobile app to enable your field users to securely connect with healthcare professionals and organizations through their iPads. Field users can access and work with critical data, content (PDFs, HTML5, videos), reports, and smart summaries with or without an internet connection.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

The Life Sciences Cloud mobile app is available for iPad in the [Apple App Store](https://apps.apple.com/us/app/life-sciences-cloud-mobile/id6499238627).

- Supported devices: iPad, iPad Air, and iPad Pro models that Apple introduced on or after January 1, 2024. Support includes Wi-Fi and Wi-Fi + Cellular variants, all supported screen sizes, and all factory storage configurations. Eligibility is based on the model introduction date, not the purchase date. iPad mini isn't supported.
- Supported OS Versions: iOS 26.0+

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Flows are not supported in the Life Sciences Cloud mobile app.

## Event Management

For Event Management, use the Life Sciences Cloud mobile app. The standard Salesforce mobile app doesn't support the Life Sciences event workflow. Assigning a record page to the Phone form factor doesn't change this support boundary.

Users need the View DeveloperName system permission to log in to the Life Sciences Cloud mobile app. Without this permission, metadata download fails after users tap Continue. For details, see [Assign Permission Sets to Life Sciences Customer Engagement Users](http://alesforce.com/s/articleView?id=ind.lsc_customer_engagement_assign_permission_sets.htm).

Check the mobile support of each configured workflow action. Custom checklist and validation scripts can run locally; customer server automation runs when event changes synchronize with Salesforce. For workflow-specific app and integration limitations, see [Event Management Workflow](https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_workflow.htm&release=264.0.0&type=5 "Configure the event lifecycle, role-based actions, and record permissions with Life Sciences workflows. Use the Managed Event object's Status field and add the Life Sciences Event Workflow component to the Managed Event record page.").

- **[Customize the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_configure_customer_engagement_mobile_app_admin_console.htm&release=264.0.0&type=5)**  
    Help your field teams manage their daily tasks efficiently using the Life Sciences Cloud Mobile app. Configure object metadata cache settings, application settings, profile-based configurations, and UI customizations to control data access, feature behavior, and the overall mobile app experience for your organization.
- **[Synchronization Management](https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management.htm&release=264.0.0&type=5)**  
    Define device synchronization settings between the Life Sciences Cloud mobile app and your Salesforce org to support data management and control. Help your mobile app users keep their data current so they can make well-informed decisions.
- **[Deep Linking for the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_deep_linking.htm&release=264.0.0&type=5)**  
    Your sales reps rely on their mobile devices to perform complex tasks and navigate between multiple tabs, records, or actions. With deep linking, you can use supported URL schemes to send users directly to the right spot in the Life Sciences Cloud mobile app from a third-party or web app. For example, deep links can open specific records, create a record with prepopulated data, or perform a specific action when the app opens.
- **[Life Sciences Cloud (LSC) Apps](https://help.salesforce.com/s/articleView?id=ind.lsc_custom_lwc_apps.htm&release=264.0.0&type=5)**  
    LSC Apps are custom Lightning web components (LWCs) that you can create and embed on the Life Sciences Cloud mobile app. These apps help you to design and implement complex features and integrations on Lightning pages and in the Life Sciences Cloud mobile app.
- **[Mobile Device Management with the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_mdm.htm&release=264.0.0&type=5)**  
    The Life Sciences Cloud mobile app supports Mobile Device Management (MDM) through the Salesforce Mobile SDK's managed app configuration. When you manage the app with MDM, field users don't download or update the app from the public Apple App Store. Instead, you control whether field users get the app and its updates from your enterprise app store or whether the MDM provider delivers updates directly to their devices.
- **[Global Search in the Life Sciences Cloud Mobile App](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_global_search.htm&release=264.0.0&type=5)**  
    Quickly find information in the Life Sciences Cloud mobile app by using the Global Search feature to search across a predefined set of objects and fields within the iPad database. You can instantly access recently viewed records via Global Search.
- **[Understand How the Life Sciences Cloud Mobile App Shows Empty Fields](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_empty_fields.htm&release=264.0.0&type=5)**  
    The Life Sciences Cloud mobile app uses a fixed display for empty fields. You can't configure which placeholder a field shows. The display depends on the field type, and it isn't the same as a blank field on the desktop site.
- **[Compare the Life Sciences Cloud Mobile App and Desktop Site](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_mobile_desktop_comparison.htm&release=264.0.0&type=5)**  
    Here are some highlights of how the Life Sciences Cloud mobile app compares with the desktop site.
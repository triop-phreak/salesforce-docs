---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 660332bb9f7133b102fcc963c76bfa0fa92aa425084092985f5eb6a4615e8abe
title: Create and Share the Advanced Account Forecasting Analytics for Manufacturing App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_aaf_admin_analytics_create_share_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_admin_analytics_create_share_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69742dbbff4f215b58fd5a062cc07f831be38062dbd557974197d3019effc4b1
description: Create an app from the Advanced Account Forecasting Analytics for Manufacturing template and share it with your users.
products:
  - Manufacturing
release: "264"
---
# Create and Share the Advanced Account Forecasting Analytics for Manufacturing App

Create an app from the Advanced Account Forecasting Analytics for Manufacturing template and share it with your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Create the Advanced Account Forecasting Analytics for Manufacturing App

Create the Advanced Account Forecasting Analytics for Manufacturing App in the CRM Analytics Studio.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Before you create the app, make sure that Sales Agreements are enabled in your org. For more information on how to enable Sales Agreements, see [Enable Features for Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_enable_features.htm&type=5&language=en_US).

1. In CRM Analytics Studio, click **Create** and then select **App**.
2. Select the **Advanced Account Forecasting Analytics for Manufacturing** template, then click **Continue**.
3. Review the preview page, then click **Continue**.
4. To create an app or use settings from an existing app, make a selection, and click **Continue**.
    
    Analytics runs a compatibility check of the data in your Salesforce org.
5. If the compatibility check uncovers any issues, follow the instructions in the error message to resolve them. Then, try to create the app again. When the compatibility check completes successfully, click **Looks good, next**.
6. The next page of the wizard asks you to make these selections.
    1. Select fields for Forecasting Revenue and Quantity. Select the Forecast Revenue and Forecast Quantity measures you’ve configured in the Forecast Set in Advanced Account Forecasting Setup.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
        
        Note Your app contains only the data for the measures you select.
    2. Select custom Dimensions for Forecasting. You can select up to two custom dimensions from the Advanced Account Forecast Fact object for forecasting.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
        
        Note If you don’t want to see forecasts for custom dimensions in your app skip to step 8.
    3. Select custom dimension from the Orders object to map with the first custom dimension selected from the Forecast Fact object.
    4. Select custom dimension from the Orders object to map with the second custom dimension selected from the Forecast Fact object.
7. Click **Looks good, next**.
8. Name your app, then click **Create**.
    
    The process takes a few minutes. When it completes, refresh the page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note If you see an error saying the Analytics Integration User doesn’t have access to selected fields, update the field-level security for the app. See [Set Field-Level Security for the Advanced Account Forecasting Analytics for Manufacturing App](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_admin_analytics_set_field_security.htm&release=264.0.0&type=5 "Before you create the Advanced Account Forecasting Analytics for Manufacturing app, make sure that the Analytics Cloud Integration User profile has access to all of the fields that the app uses."). For more information about FLS, see [Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US) in Salesforce Help.

## Share the Advanced Account Forecasting Analytics for Manufacturing App

Share the app with your users. You can share it only with users who are assigned the admin or user permission sets for Advanced Account Forecasting Analytics for Manufacturing.

1. In CRM Analytics Studio, open your app and click the share button.
2. On the Give Access tab of the share window, under Invite others, add the names of users in your org.
3. For every user you add, select their level of access: Viewer, Editor, or Manager.
4. Save your changes.
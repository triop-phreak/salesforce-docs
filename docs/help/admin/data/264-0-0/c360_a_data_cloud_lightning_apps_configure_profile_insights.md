---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fde05cad0fafe22a1794a468a8c0f989df842bf283256810d65f6f1672beb17
title: Configure the Data 360 Profile Insights Lightning App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_lightning_apps_configure_profile_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_lightning_apps_configure_profile_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb10bb361f1fd790ae81f382493b85fca83d0ea6fb1b0e8b428b726f74d4849a
description: Use the Lightning App Builder to set up the Data 360 Profile Insights app to show from a measure from a selected calculated insight.
products:
  - Data 360
release: "264"
---
# Configure the Data 360 Profile Insights Lightning App

Use the Lightning App Builder to set up the Data 360 Profile Insights app to show from a measure from a selected calculated insight.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">User Permissions Needed</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To create and save Lightning pages in the Lightning App Builder</td><td class="slds-cell-wrap" style="vertical-align:top;">Customize Application</td></tr></tbody></table>

The app is added by default to the profile explorer’s profile detail page. You can also add it to the Contact record home page in a connected Salesforce org.

1. Go to the Lightning page where you want to configure the app.
2. From the Setup menu on the page, click **Edit Page** to access the Lightning App Builder.
3. Add the Data Cloud Profile Insights app to the record home page. If it’s already added, click the app to select it.
4. Select a data space. If Default is the only data space option, select **Default**.
5. Select a primary data model object (DMO).
    
    The profile data is drawn from this object.
6. Wait while the unified individual link object is populated.
7. Select a calculated insight.
    
    The app can only display measures from a calculated insight with a single dimension.
8. Select a numeric measure to show in the app. If the measure is an amount of money, select **Format as Currency**.
9. Save and activate the component.
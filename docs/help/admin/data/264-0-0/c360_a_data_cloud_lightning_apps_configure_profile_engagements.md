---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91edee2af888bbe232d01c036c81d5c599e5719d2c31ca6037d5c9bc035155fd
title: Configure the Data 360 Profile Engagements Lightning App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_lightning_apps_configure_profile_engagements.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_lightning_apps_configure_profile_engagements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a791f42966b3cfc82dd949762989d6041844c65711190be00d6657f5e7b7dc69
description: Use the Lightning App Builder to set up the Data 360 Profile Engagements app to show engagement activity related to a unified profile.
products:
  - Data 360
release: "264"
---
# Configure the Data 360 Profile Engagements Lightning App

Use the Lightning App Builder to set up the Data 360 Profile Engagements app to show engagement activity related to a unified profile.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">User Permissions Needed</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To create and save Lightning pages in the Lightning App Builder</td><td class="slds-cell-wrap" style="vertical-align:top;">Customize Application</td></tr></tbody></table>

The app is added by default to the profile explorer’s profile detail page. You can also add it to the Contact record home page in a connected Salesforce org.

1. Go to the Lightning page where you want to configure the app.
2. From the page’s Setup menu, select **Edit Page** to access the Lightning App Builder.
3. Add the Data Cloud Profile Engagements app to the record home page. If it’s already added, click the app to select it.
4. Select a data space. If Default is the only data space option, select **Default**.
5. Select a primary data model object (DMO).
    
    The profile data is drawn from this object.
6. Wait while the unified individual link object is populated.
7. Click **Select** to open the Engagement DMO selection window. Move up to five DMOs from Available to Selected, and then click **OK**.
    
    The app displays data from selected objects, including activity name and date for all objects. For Standard DMOs from default data spaces, it also shows the Engagement Channel Action name.
8. Save and activate the component.
9. By default, data from the last 7 days is displayed. Click the filter icon to choose to display data from the last 30 days or 90 days.
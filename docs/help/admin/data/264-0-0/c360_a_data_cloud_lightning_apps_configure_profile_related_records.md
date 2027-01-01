---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ec8b0fd4f0a4e585fc3bc7686f10b9b2c4f6c098dedce7006058d0331b12ae5
title: Configure the Data 360 Profile Related Records Lightning App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_lightning_apps_configure_profile_related_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_lightning_apps_configure_profile_related_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 621dabdf5fd77bfe8a5df3fbd4b602300518685c68004786ac7711aa8ff6ca92
description: Use the Lightning App Builder to set up the Data 360 Profile Related Records app to show records related to a unified profile.
products:
  - Data 360
release: "264"
---
# Configure the Data 360 Profile Related Records Lightning App

Use the Lightning App Builder to set up the Data 360 Profile Related Records app to show records related to a unified profile.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">User Permissions Needed</td><td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To create and save Lightning pages in the Lightning App Builder</td><td class="slds-cell-wrap" style="vertical-align:top;">Customize Application</td></tr></tbody></table>

The app is added by default to the profile explorer’s profile detail page. You can also add it to the Contact record home page in a connected Salesforce org.

1. Navigate to the Lightning page where you want to configure a Data Cloud Lightning app.
2. From the Setup menu on the page, click **Edit Page** to access the Lightning App Builder.
3. Add the Data Cloud Profile Related Records app to the record home page. If it’s already added, click the app to select it.
4. Select a data space. If Default is the only data space option, select **Default**.
5. Select a primary data model object (DMO).
    
    The profile data is drawn from this object.
6. Wait while the unified individual link object is populated.
7. Select a related data model object. The app shows records from fields in the object you select.
    
    Only objects directly related to the Unified Individual DMO are available.
8. Click **Select** to open the Select Fields window. Move up to 10 fields from Available to Selected, then click **OK**. Data from selected fields is shown in the app.
9. Select the icon to display on the profile related records app.
10. Save and activate the component.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aca813bc8dc76f8a0863c9a1f27c646be40142f175a08b1700a651353fdf0fe1
title: Create a Data Share Target to Connect with Google BigQuery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_data_share_target_google_bq.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_google_bq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3470f83a12431dba39eea746901e552118932f8a082814cc14f058bfd570b479
description: To establish connectivity with a Google BigQuery account, create a data share target in Data 360.
products:
  - Data 360
release: "264"
---
# Create a Data Share Target to Connect with Google BigQuery

To establish connectivity with a Google BigQuery account, create a data share target in Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

1. In Data 360, on the Data Shares Target tab, click **New**.
2. For the connection type, select **Google BigQuery**, and click **Next**.
3. Enter these details.
    1. For Label, enter a display name up to 20 characters for the data share target.
        
        The API name is auto-populated to match the label name, but you can use a different API name.
    2. For Google Cloud Principal, enter a verified user/group email address from a valid Google Workspace domain or enter a service account ID.
    3. For Type, choose **User**, **Group**, or **Service Account** to match the Google Cloud Principal you entered.
        
        You can’t create multiple data share targets with the same Google Cloud Principal and Type.
    4. For Type with **User** or **Group**, select **Skip authentication** to connect without signing in.
4. Click **Save**.
    
    For a user or group type, if **Skip authentication** isn’t selected, the Google sign-on page appears. Authenticate the Google Cloud Principal. You’re redirected to Data 360, and the data share target becomes active.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49fa7936237f1b424335128b9530f3dd65704a34d8b8f541e7e16fe1b9f8881f
title: Enrich Your Org with 360 Data and Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pfs_copy_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pfs_copy_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc6245622ff39aca60617e4fadbcfee0238217dd98a24cba464544957bc621b8
description: Create related list and copy field enrichments for your record pages with data from Data Cloud.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enrich Your Org with 360 Data and Insights

Create related list and copy field enrichments for your record pages with data from Data Cloud.

Add cleaned and harmonized data from across your organization to your org through Data Cloud enrichments. This step is optional. For more help, see **[](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_trigger_data_cloud.htm&type=5&language=en_US)**[Enrich Your Org with 360 Data And Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_enrich_your_org_with_data_and_insights.htm&type=5&language=en_US)****.

Copy the Asset Health Score calculated insight to the Health Score field in the Asset object.

1. Go to **Setup > Enrichment > Copy Field**.
2. Click **New**, select these values, and click **Next**.
    1. Data Space: **default**.
    2. Data Cloud Object: **AssetHealthScore\_CRM**.
    3. Target Object: **Asset**.
3. Select **AssetHealthScore** and click **Next**.
4. Provide the desired **Label** and **API Name**,and click **Next**.
5. Select the **Health Score** field for the **Asset** dropdown in the **Field Mapping** tab.
6. Click **Save and Start Sync**.
7. After the sync is completed, go to the Asset list view updated [here](https://salesforce.quip.com/a7nLA4Zaci6t#temp:C:DLL545294777fa74dfba6ca157e2) to view the Health Score data.

To visualize your asset scores in one view, add the Health Score field to a list view.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_note.png)

Note Check the Visibility of the Health Score field for a profile at Setup > Object Manager > Asset > Fields & Relationships > Health Score > Set Field-Level Security.

1. Search for **Assets** through the **App Launcher**.
2. Change to the list view desired, such as **All Assets** or any list previously created.
3. Click the icon for **List View Controls** .
4. Click **Select Fields to Display**.
5. Find the **Health Score** in the **Available Fields** section, move it to the **Visible Fields** section, and click **Save**.
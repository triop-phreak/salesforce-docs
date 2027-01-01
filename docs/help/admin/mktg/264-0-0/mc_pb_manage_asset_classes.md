---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75c0c304f540002899a9df9f8777a5b52e4d99830f09076090cf08d07d8d0088
title: Manage Asset Classes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pb_manage_asset_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pb_manage_asset_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56f587da4517cd80bcc651615a2cc446df089f9ff1c018192a6f249c65792ec1
description: You can add, modify, archive, and restore asset classes.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Manage Asset Classes

You can add, modify, archive, and restore asset classes.

1. In Einstein Content Selection Settings, in the Configure Asset Classes section, click **Edit**.
2. To create an asset class, click **New Asset Class**, and name and describe the asset class.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_tip.png)
    
    Tip Create an asset class instead of renaming an existing asset class. Move the assets to the new class, then archive the defunct asset class.
3. If targeting by weather in the asset class and you have Weather enabled for Einstein Content Selection in Setup, follow these steps.
    1. Configure the asset class to be weather-enabled. You can then apply a set of weather-specific asset attributes to the assets in the class.
    2. Choose the behavior to use when a subscriber’s location isn’t available.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
        
        Note
        
        If you select **Show only assets without weather attribute values** and configure a weather-enabled asset class, you need enough assets without weather attributes in case profile information doesn't include the appropriate location information. If you’re using weather only as an additional attribute to refine targeting but it isn’t exclusionary, we recommend selecting **Show assets with any weather attribute values**.
    3. Choose the forecast period.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
        
        Note
        
        When forecasted weather includes multiple days, an occurrence on any of the days triggers a selection. If multiple conditions apply during a forecast period, assets with either matching asset attribute apply. When you want to forecast over multiple days and select assets based on a single condition, create an asset attribute for the matching condition only, select **Show only assets without any weather attribute values**. Then, provide several assets without any weather attribute values defined.
4. To edit, archive, or restore an asset class, click ![the down arrow beside the words Asset Classes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_pb_down_arrow_icon.png) next to the asset class.
    
    1. Select **Archived Asset Classes**.
    2. Click ![the arrow icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/mc_data_management_and_analytics/images/mc_pb_edit_dropdown_icon.png) next to the asset class to restore.
    3. Click **Restore**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note When you archive asset classes, all fallback image designations are automatically removed and archived.

#### See Also

- [Einstein Content Selection](https://help.salesforce.com/s/articleView?id=mktg.mc_pb_einstein_content_selection.htm&release=264.0.0&type=5 "Einstein Content Selection is a no-code, open-time experimentation tool for personalized content. Because Einstein selects content at open time, it continues to evaluate for winning content while also experimenting to ensure that click-through rates are optimized.")
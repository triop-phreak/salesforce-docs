---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 278021b726b87da5ad4b9c0bccdb7f5df00f6e3cb8aad5d85793398d043dd735
title: Delete Deprecated Items from Your NPSP Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_delete_deprecated_items_from_your_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_deprecated_items_from_your_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3232a5e5cfd6a1010eb90cf254a1ff1a1f7a9053651362f3e73f85195090a442
description: Nonprofit Success Pack has changed over the years. As we improve the product, there are inevitably deprecated items that are no longer required and as part of our cleanup efforts, we mark items for deletion so that you can safely remove them from your org if you'd like to. Keep in mind that you don't have to remove them—these deprecated items won't have any impact on your org.
products:
  - Nonprofit
release: "264"
---
# Delete Deprecated Items from Your NPSP Org

Nonprofit Success Pack has changed over the years. As we improve the product, there are inevitably deprecated items that are no longer required and as part of our cleanup efforts, we mark items for deletion so that you can safely remove them from your org if you'd like to. Keep in mind that you don't have to remove them—these deprecated items won't have any impact on your org.

_**We strongly recommend you delete the metadata in an upgraded Sandbox org and test your daily processes before deleting in an upgraded production org.**_

These items can include:

- Custom Fields in Objects or Settings
- Custom Settings
- Reports
- Static Resources
- Tabs
- Visualforce Pages

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)

Important You will only be able to delete packaged fields that have been marked for deletion by Salesforce.org.

- **[Remove Custom Fields in Objects](https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_deprecated_items_from_your_org.htm&release=264.0.0&type=5)**  
    Learn how to remove custom fields in objects.
- **[Remove Custom Fields in Custom Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_deprecated_items_from_your_org.htm&release=264.0.0&type=5)**  
    Learn how to delete custom fields in custom settings.
- **[Remove Custom Settings](https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_deprecated_items_from_your_org.htm&release=264.0.0&type=5)**  
    Learn how to remove custom settings.
- **[Remove Custom Tabs](https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_deprecated_items_from_your_org.htm&release=264.0.0&type=5)**  
    Learn how to remove custom tabs.
- **[Remove Lightning Components](https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_deprecated_items_from_your_org.htm&release=264.0.0&type=5)**  
    Remove any deprecated Lightning Components from your org.
- **[Remove Static Resources](https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_deprecated_items_from_your_org.htm&release=264.0.0&type=5)**  
    Learn how to remove static resources.
- **[Remove Visualforce Pages](https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_deprecated_items_from_your_org.htm&release=264.0.0&type=5)**  
    Learn how to delete visualforce pages.
- **[Items That Are Safe to Remove](https://help.salesforce.com/s/articleView?id=sfdo.npsp_delete_deprecated_items_from_your_org.htm&release=264.0.0&type=5)**  
    The following items are safe to remove. The list is organized by type.

## Remove Custom Fields in Objects

Learn how to remove custom fields in objects.

1. In Setup, click the Object Manager tab, then click the object whose fields you want to remove.
2. Click **Fields & Relationships**.
3. Next to the field you want to remove, click ![Show more actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/show_more_actions_icon.png), then click **Delete**. Note that you'll only see a Delete link next to fields that are safe to delete.

## Remove Custom Fields in Custom Settings

Learn how to delete custom fields in custom settings.

1. In Setup, enter Custom Settings in the Quick Find box, then click **Custom Settings**.
2. Click the name of the Custom Setting that has fields you want to remove.
3. Click **Del** next to the field.

## Remove Custom Settings

Learn how to remove custom settings.

1. In Setup, enter Custom Settings in the Quick Find box, then click **Custom Settings**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note You may have a large number of custom settings. If so, we recommend sorting by the Namespace column so that you can easily find the right settings to remove.
2. Click **Delete** next to the Custom Setting you want to remove.

## Remove Custom Tabs

Learn how to remove custom tabs.

1. In Setup, enter Tabs in the Quick Find box, then click **Tabs**.
2. Click **Del** next to the tab you want to remove.

## Remove Lightning Components

Remove any deprecated Lightning Components from your org.

1. In Setup, enter Lightning Components in Quick Find, then click **Lightning Components**.
2. Click **Del** next to the component you want to remove.

## Remove Static Resources

Learn how to remove static resources.

1. In Setup, enter Static in the Quick Find box, then click **Static Resources**.
2. Click **Del** next to the Static Resource you want to remove.

## Remove Visualforce Pages

Learn how to delete visualforce pages.

1. In Setup, enter Visualforce Pages in the Quick Find box, then click **Visualforce Pages**.
2. Click **Del** next to the page you want to remove.

## Items That Are Safe to Remove

The following items are safe to remove. The list is organized by type.

  
| **Type** | **Name** | **Namespace** |
| --- | --- | --- |
| Custom Setting | DEPRECATED-RD Error Queue | npe03 |
| Custom Setting Fields | Recurring Donations Settings Field: DEPRECATED-Disable Sched of Nightly Job | npe03 |
| Custom Setting Fields | Recurring Donations Settings Field:DEPRECATED-Nightly Update ID | npe03 |
| Custom Setting Fields | Recurring Donations Settings Field:DEPRECATED-Has Package Update | npe03 |
| Custom Setting Fields | Recurring Donations Settings Field:DEPRECATED-Package Update URL | npe03 |
| Custom Setting Fields | Recurring Donations Settings Field:DEPRECATED-Max Package Version | npe03 |
| Custom Setting Fields | Recurring Donations Settings Field:DEPRECATED-Last Update Check | npe03 |
| Custom Tab | Recurring Donations Settings | npe03 |
| Lightning Component | utilCustomErrors | npsp |
| Static Resource | ArborJS.resource | npe4 |
| Static Resource | AToolTip.resource | npe4 |
| Visualforce Page | RecurringDonationsSettings | npe03 |
| Visualforce Page | RecurringDonations\_AddDonationsBTN | npe03 |
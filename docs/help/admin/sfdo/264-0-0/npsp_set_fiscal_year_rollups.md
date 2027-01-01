---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 456ba083b81d8ed1d47339475ce6341e060bbfa771b38be3a333527ab49fc575
title: Set Fiscal Year Rollups
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_set_fiscal_year_rollups.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_set_fiscal_year_rollups.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c37ecd59d3044160f506202a9f1798a54e44227a5abcaaed7d051a397e1c583
description: NPSP supports rollups and reports based on your organization's fiscal year, as long as you configure your fiscal year according to the instructions below.
products:
  - Nonprofit
release: "264"
---
# Set Fiscal Year Rollups

NPSP supports rollups and reports based on your organization's fiscal year, as long as you configure your fiscal year according to the instructions below.

- **[Configure Your Fiscal Year](https://help.salesforce.com/s/articleView?id=sfdo.npsp_set_fiscal_year_rollups.htm&release=264.0.0&type=5)**  
    Follow these steps to configure your fiscal year.
- **[Set Rollups Based on Fiscal Year](https://help.salesforce.com/s/articleView?id=sfdo.npsp_set_fiscal_year_rollups.htm&release=264.0.0&type=5)**  
    Learn how to configure Customizable Rollups to calculate based on fiscal year.

## Configure Your Fiscal Year

Follow these steps to configure your fiscal year.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/setup.png), then click **Setup**.
2. From Setup, enter Fiscal Year in the Quick Find box, then select **Fiscal Year**.
3. Select the **Standard Fiscal Year** radio button.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)
    
    Important NPSP does not support Custom Fiscal Years. You must select Standard Fiscal Year for NPSP rollups and reports to work properly.
4. Select the **Fiscal Year Start Month** based on your organization's fiscal year.
5. In the **Fiscal Year is Based On** field, choose The ending month.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_important.png)
    
    Important NPSP requires that your fiscal year setting be based on the ending month so that rollups calculate correctly.
    
    ![Fiscal Year Information settings.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/fiscal_year_edit.png)
6. Click **Save**.

## Set Rollups Based on Fiscal Year

Learn how to configure Customizable Rollups to calculate based on fiscal year.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note Watch the Nonprofit Salesforce How-To Series videos about [NPSP Set Fiscal Year Rollups](https://www.youtube.com/watch?v=Z9DZxip-Svw).

1. Click the **NPSP Settings** tab. If you don't see the tab, find it in the App Launcher (![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/resources-product/images/app_launcher_icon.png)).
2. Click ****Donations** | **Customizable Rollups**.**
3. Click **Configure Customizable Rollups**.
4. To use fiscal year for an existing rollup, in the row for the rollup, click the down arrow and then click **Edit**. To create a new rollup that will use fiscal year, click **New**.
5. Select the **Use Fiscal Year** checkbox.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)
    
    Note The **Use Fiscal Year** option only appears if the Operation field is set to Years Donated, Best Year, Best Year Total OR if the Time Frame field is set to Years Ago.
    
    ![Account Best Gift Year rollup edit screen with Use Fiscal Year checkbox selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/nonprofit_success_pack/images/fiscal_year.png)
6. Click **Save.**

The rollup values update with the next nightly batch job.
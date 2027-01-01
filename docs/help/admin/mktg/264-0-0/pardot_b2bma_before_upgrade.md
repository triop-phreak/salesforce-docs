---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9e6faab74918135623668d7a859e0ad0fbfb4cc61112670b42f9411f9656b0b
title: Before You Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_b2bma_before_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_before_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c9612487a269824a9f746d2b7e268df442ed5c69f2a8a3d55ee196878ea2f44
description: Before you upgrade a B2B Marketing Analytics app, identify and log the dataset IDs that are referenced in your dataflows, lenses, and dashboards. The upgrade automatically replaces the IDs that are necessary for the standard dashboards in your app.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Before You Upgrade

Before you upgrade a B2B Marketing Analytics app, identify and log the dataset IDs that are referenced in your dataflows, lenses, and dashboards. The upgrade automatically replaces the IDs that are necessary for the standard dashboards in your app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Available for an extra cost in legacy Account Engagement <strong>Pro</strong> and <strong>Ultimate</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11419e86">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11419e86 ">To upgrade a B2B Marketing Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11419e86 ">Manage CRM Analytics Templated Apps AND Create B2B Marketing Analytics Apps OR
              B2B Marketing Analytics permission set</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important Perform this migration task only for custom dashboards and lenses in your B2B Marketing Analytics app that reference Account Engagement datasets.

Each time Salesforce releases new features or enhancements to B2B Marketing Analytics, users must upgrade their apps. When you load the new version, it overwrites dataset IDs and details that break the customizations you have made. To make sure that you don’t lose work, save a backup copy of your app and log the Account Engagement dataset IDs that are being used.

During the upgrade, we recommend creating an app instead of overwriting the current one. After you verify that everything works as expected, you can delete the old version.

First, identify the dataset IDs that are in use. Create a tracking spreadsheet where you can list IDs, names, and usage for reference throughout this process. To prevent custom lenses and reports from being overwritten, save everything to a private or shared app.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_tip.png)

Tip Some datasets in Analytics Studio aren’t used in B2B Marketing Analytics apps. You can find out which app uses a dataset in the Usage table.

1. Open Analytics Studio, and select **Data Manager** and then select **Data**.
2. For the datasets used in a B2B Marketing Analytics app, click the action menu and select **Edit Dataset**.
3. In the page URL, find the dataset ID and add it to your tracking document.
    
    ![The URL field shows the “#editDataset/0Ab2c00000x7x9ABC,” where the alphanumeric string after the slash is highlighted to indicate the dataset ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_b2bma_dataset_url.png)
4. In the Usage section, find out where the dataset is being used and copy that information to your tracking document.
    
    Some datasets in Analytics Studio aren’t used in B2B Marketing Analytics apps. Make sure that the App column shows a B2B Marketing Analytics app. Other apps, such as Engagement History, Private App, or Shared App, don’t need any changes.

Repeat this task for all your Account Engagement datasets. Save the IDs, dataset names, and where each one is used in your tracking document. You can reference this information while you edit your custom app.

Everything left in the B2B Marketing Analytics app is overwritten when you upgrade. If you use custom reports or lenses, copy them into the My Private Apps or My Shared Apps folders to protect them from deletion.

- In Analytics Studio, filter your view to Dashboards.
- Click the action menu and select **Edit**.
- Save the dashboard and select **My Private App** or **My Shared App** in the App field.
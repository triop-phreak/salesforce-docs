---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08cca0127dca37d79da1aa0500a725a07095793bb75fefda68dadfb953ddc216
title: After Your Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_b2bma_after_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_b2bma_after_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4d59f8d661e59d8d7efae463cd844039c8b8f25be38b4d3ab6eb3a5f4d322fe0
description: Now that you’ve prepared your tracking spreadsheet and upgraded the B2B Marketing Analytics app, reinstate your customizations.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# After Your Upgrade

Now that you’ve prepared your tracking spreadsheet and upgraded the B2B Marketing Analytics app, reinstate your customizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span> with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for additional cost in legacy <span>Account Engagement</span> <strong>Pro</strong> or <strong>Ultimate</strong> Editions with Salesforce <strong>Enterprise</strong> Edition or higher</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61820e87">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61820e87 ">To upgrade a B2B Marketing Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61820e87 ">
              <p>Manage CRM Analytics Templated Apps AND Create B2B Marketing Analytics Apps</p>
              <p>OR</p>
              <p style="margin-bottom:0;">B2B Marketing Analytics permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The upgraded app uses new dataset IDs. To make sure that your custom apps continue to puto pull the correct data from. ll the correct data from Account Engagement, replace the older IDs with the new dataset IDs. First, test the changes in your private or shared app, and then copy the changes to the upgraded app.

1. Open Analytics Studio, and select **Data Manager**.
2. For any datasets used in a B2B Marketing Analytics app, click the action menu and select **Edit Dataset**.
3. In the page URL, find the dataset ID and add it to your tracking document.
    
    ![The URL field shows the “#editDataset/0Ab2c00000x7x9ABC,” where the alphanumeric string after the slash is highlighted to indicate the dataset ID](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_b2bma_dataset_url.png)
4. In My Private App or My Shared App, open the custom dashboard you saved.
5. Click CTRL+E or CMD+E to open the JSON editor.
6. In the Layouts section, look for the old dataset IDs and replace them with the new IDs.
    
    ![A snippet of the JSON editor shows a dataset: attribute with the ID highlighted as id: 0FbB0000000DPVVKA4](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_b2bma_dataset_json_id.png)
7. Test these changes in the private or shared folder, and make sure that data appears as expected.
8. When everything is working properly, save or clone your testing app into your upgraded B2B Marketing Analytics app.
    
    ![Save modal shows the Apps field menu dropdown with a new B2BMA app selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_b2bma_migrate_save.png)
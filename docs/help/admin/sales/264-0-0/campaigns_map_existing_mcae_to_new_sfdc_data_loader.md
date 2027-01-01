---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d1f3a2f20c943b543660f82d92c8fbf75ca01864da226730ae9ebd2fe33f4e2
title: Connect Existing Campaigns with Salesforce Data Loader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_map_existing_mcae_to_new_sfdc_data_loader.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_map_existing_mcae_to_new_sfdc_data_loader.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 50c472605a87d436a37150eedf9ec7766efff911fee84dd15d1a0442ee6e0ab0
description: Connect multiple existing Account Engagement campaigns to new Salesforce campaigns in bulk using Salesforce Data Loader.
products:
  - Sales Cloud
release: "264"
---
# Connect Existing Campaigns with Salesforce Data Loader

Connect multiple existing Account Engagement campaigns to new Salesforce campaigns in bulk using Salesforce Data Loader.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Account Engagement Editions with Salesforce <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40754e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40754e79 ">To connect campaigns with Salesforce Data Loader:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40754e79 ">Account Engagement Administrator role</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Pardot is now known as Marketing Cloud Account Engagement. We wish we could snap our fingers to update the name everywhere, but you can expect to see the previous name in a few places until we replace it, including in the app itself.

1. Open the Account Engagement Campaigns page.
    - In Account Engagement, select **Marketing** and then **Campaigns**.
    - In the Lightning app, select **Account Engagement Campaigns**. This tab isn’t visible by default—an admin must add it.
2. Click **Bulk Connect Pardot Campaigns to New Salesforce Campaigns**.
    
    Salesforce exports the file NewConnectedCampaigns.csv, which contains a list of your unconnected campaigns.
3. If your org has required custom fields for campaigns, add a column for each custom field name to the CSV file.
4. Log in with your Salesforce account credentials so you can [insert, update, or delete data using Data Loader](https://developer.salesforce.com/docs/atlas.en-us.dataLoader.meta/dataLoader/inserting_updating_or_deleting_data.htm).
5. Select **Data**.
6. Select **Show all Salesforce objects**, and select **Campaign**.
7. Click **Browse**, and open the NewConnectedCampaigns.csv file.
8. Click **Next** and after the object and CSV file are initialized, click **OK**.
9. Salesforce Data Loader prompts you to map Salesforce campaign fields to the Account Engagement campaign fields in the CSV file. Accept the default mappings. If you added custom field columns to the CSV file, find the field on the left and select its corresponding CSV column.
10. Click **Create or Edit a Map**, select **Auto-Match Fields to Columns**, and then click **OK**.
    
    A confirmation page shows the field mappings and the number of new Salesforce campaign records to be created.
11. Click **Next**, choose the folder to save the campaigns in, and select **Finish**.

Salesforce Data Loader reports the number of campaigns created and any failures. If a campaign fails to create, the reason is listed in the ERROR column. After a short wait, the newly connected campaigns appear in the Connected Campaigns view on the Account Engagement Campaigns page.

When you use Salesforce Data Loader to map campaigns, the Pardot Campaign ID field is added to your records for organization purposes. This field isn’t shown on campaigns mapped via other methods, so we recommend that you don’t use the field in reports or page layouts.
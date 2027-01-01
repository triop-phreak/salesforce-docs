---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1c64ff0ddb0832fb68f1307ca726dddcdc0dc95327d09fe0035879b395cb259
title: Update Summary Record for Ad Availability View Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ad_availability_summary_rec_res.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ad_availability_summary_rec_res.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59bdd73fb3dca4ff01b313dca1e317145d3c78e47876b9d3f4a566b3e2e0d77d
description: Update the Summary Metadata record, which was set as Media Grid Row Actions during the media cloud setup, to the correct label name and configuration type. This allows users to customize the summary component.
products:
  - Media
release: "264"
---
# Update Summary Record for Ad Availability View Configuration

Update the Summary Metadata record, which was set as Media Grid Row Actions during the media cloud setup, to the correct label name and configuration type. This allows users to customize the summary component.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Growth or Media Cloud - Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49301e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49301e61 ">To update record:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49301e61 ">
              <p style="margin-bottom:0;">Edit on the object for the kind of record you’re editing</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you update the record label and configuration type, make sure to add Summary to the Configuration Type picklist values in the Ad Availability View Configurations object. For more information, see [Add Picklist Values](https://help.salesforce.com/s/articleView?id=platform.fields_picklist_add_values.htm&type=5&language=en_US).

1. From the App Launcher, find and select **Ad Availability View Configurations**.
2. Open the Media Grid Row Actions record that has the incorrect configuration type and label.
    
    To identify the record to update, open a Media Grid Row Actions record and check for Summary in the Configuration Key field.
3. Update the label name to Summary Metadata.
4. For Configuration Type, select **Summary**.
5. Save your changes.
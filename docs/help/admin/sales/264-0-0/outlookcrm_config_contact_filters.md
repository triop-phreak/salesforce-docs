---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14f1671a69b4ad448538d1d60aeebe03a8e55316af842289e625b9a8dd195898
title: Configure Contact Filters for Salesforce for Outlook (Retiring)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/outlookcrm_config_contact_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_contact_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a89fb130e738bd0f7d05f8750ae788ed01c730019c86a19a32f2269a1ba3c83
description: Specify which contacts sync between Microsoft® Outlook® and Salesforce for your sales teams.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Configure Contact Filters for Salesforce for Outlook (Retiring)

Specify which contacts sync between Microsoft® Outlook® and Salesforce for your sales teams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience, if <a href="https://help.salesforce.com/articleView?id=000351596&amp;type=1&amp;mode=1&amp;language=en_US" target="_blank">Salesforce Classic is available in your org</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the purchase of Sales Cloud or Government Cloud in: <strong>Personal</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d161223e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e92 ">To view configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e92 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e92 ">To create, edit, or delete
              configurations:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e92 ">Manage Email Client Configurations</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e92 ">To filter contacts by opportunity
              teams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e92 ">Opportunity Team Selling</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e92 ">To filter contacts by account
              teams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e92 ">Account Teams</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e92 ">To create, edit, or delete datasets
              :</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e92 ">Sync Direction can't be <kbd>Don't
                sync</kbd></td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important Full product retirement for Salesforce for Outlook is scheduled on January 30, 2027. See [Salesforce for Outlook Retirement](https://help.salesforce.com/s/articleView?id=000393445&type=1&mode=1&language=en_US). To keep integrating Microsoft Outlook with Salesforce, check out our next-generation products: the Outlook integration and Einstein Activity Capture. See [Move from Salesforce for Outlook (Retiring) to the Next-Generation Products](https://help.salesforce.com/articleView?id=outlookcrm_sfo_move_parent.htm&language=en_US).

Datasets consist of filters that limit what records sync. For example, you want to let certain users sync all contacts, but let other users sync only contacts related to their opportunity teams. In addition, you can filter by the fields in the records, such as letting users sync only contacts related to specific accounts and opportunities.

The Outlook Configuration detail page shows a summary of the configuration's current filters.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If your company uses Platform Encryption, you can’t set filters on fields you encrypted. Otherwise, Salesforce for Outlook can’t sync contacts, events, or tasks for users assigned to that configuration.

1. [Define a data set](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_def_data_sets.htm&release=264.0.0&type=5 "Datasets consist of filters that limit what records sync. Each configuration must have a dataset in order for users to sync with Outlook.") for a configuration.
2. Under Filter By Record Ownership, specify the contacts users can sync.
3. If you choose **Selected Contacts**, you can further limit which contacts users sync.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:18.93687707641196%">
              <col style="width:40.53156146179403%">
              <col style="width:40.53156146179403%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161223e215">For</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161223e218">To allow users to sync</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d161223e221">Select</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="For" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d161223e215 ">Contacts</td>

                <td data-label="To allow users to sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e218 ">All contacts that they own</td>

                <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e221 ">
                  <samp class="parmname">User's Records</samp>
                </td>

              </tr>
              <tr class="">
                <td data-label="To allow users to sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e218 ">All contacts they and their subordinates in
                  the role hierarchy own</td>

                <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e221 ">
                  <samp class="parmname">User's Team's
                    Records</samp>
                </td>

              </tr>
              <tr class="">
                <td data-label="For" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d161223e215 ">Contacts on
                  Opportunities</td>

                <td data-label="To allow users to sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e218 ">Contacts related to their
                  opportunities</td>

                <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e221 ">
                  <samp class="parmname">User's Records</samp>
                </td>

              </tr>
              <tr class="">
                <td data-label="To allow users to sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e218 ">Contacts related to opportunities that they
                  and their subordinates in the role hierarchy
                  own</td>

                <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e221 ">
                  <samp class="parmname">User's Team's
                    Records</samp>
                </td>

              </tr>
              <tr class="">
                <td data-label="To allow users to sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e218 ">Contacts related to opportunities of which
                  they are members of opportunity teams, but not
                  opportunities that users own</td>

                <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e221 ">
                  <samp class="parmname">User's Opportunity Teams'
                    Records</samp>
                </td>

              </tr>
              <tr class="">
                <td data-label="For" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d161223e215 ">Contacts on Accounts</td>

                <td data-label="To allow users to sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e218 ">Contacts related to their accounts</td>

                <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e221 ">
                  <samp class="parmname">User's Records</samp>
                </td>

              </tr>
              <tr class="">
                <td data-label="To allow users to sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e218 ">Contacts related to accounts they and their
                  subordinates in the role hierarchy own</td>

                <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e221 ">
                  <samp class="parmname">User's Team's
                    Records</samp>
                </td>

              </tr>
              <tr class="">
                <td data-label="To allow users to sync" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e218 ">Contacts related to accounts of which they
                  are a team member, but not accounts that users
                  own</td>

                <td data-label="Select" class="slds-cell-wrap" style="vertical-align:top;" headers="d161223e221 ">
                  <samp class="parmname">User's Account Teams'
                    Records</samp>
                </td>

              </tr>
            </tbody>
          </table>
4. Under Filter By Additional Objects and Fields, add the field-level filters you need.
    1. Select an object and a field within that object.
    2. Select the correct filter operator.
    3. Enter a value for the selected field.
5. To add a filter, click **Add Row**; to delete the last one in the list, click **Remove Row**.
6. Under Other Contacts to Include, you can choose to have Chatter contacts automatically sync for users of this configuration. To do this, select Sync contacts users follow in Chatter.

#### See Also

- [Salesforce for Outlook (Retiring) Contact Filters](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_filter_tips.htm&release=264.0.0&type=5 "Contact filters control the number of records that Salesforce for Outlook users can sync between Outlook and Salesforce. Review these tips when using contact filters.")
- [Define Datasets for Salesforce for Outlook (Retiring)](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_def_data_sets.htm&release=264.0.0&type=5 "Datasets consist of filters that limit what records sync. Each configuration must have a dataset in order for users to sync with Outlook.")
- [Check the Size of Salesforce for Outlook (Retiring) Datasets](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_config_test_size.htm&release=264.0.0&type=5 "You can use the Get Record Count button to check how many records sync for a sample Salesforce for Outlook user based on the configuration's filters. If the numbers are too high or low, you can adjust the filters and check the size again. The maximum record count is 5000 per object.")
- [Sample Lightning Sync and Salesforce for Outlook (Retiring) Datasets](https://help.salesforce.com/s/articleView?id=sales.outlookcrm_sample_data_sets.htm&release=264.0.0&type=5 "Because users with the same role usually have similar data sync requirements, many administrators create sync configurations based on the positions in their organization. The following sample datasets are for common Salesforce groups. Your Salesforce for Outlook and Lightning Sync users have unique needs, but you can use these examples as a reference to help you get started creating Outlook configurations (for Salesforce for Outlook users) and Lightning Sync configurations (for Lightning Sync users).")
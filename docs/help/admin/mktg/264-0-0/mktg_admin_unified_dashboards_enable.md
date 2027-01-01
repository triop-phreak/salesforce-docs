---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0940ca95e79cba4b3db098f9783759698ada7e86c6868be9500dad3ae915880f
title: Turn On Unified Engagement History Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_unified_dashboards_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_unified_dashboards_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ebf1a55b6ebae42873f982514d3712c5021c9dff02a57d757119331ef9d0096
description: To make valuable engagement data available for your sales and marketing teams, turn on Unified Engagement History Dashboards. Then, add the components to account, lead, contact, and opportunity record pages.
products:
  - Marketing
release: "264"
---
# Turn On Unified Engagement History Dashboards

To make valuable engagement data available for your sales and marketing teams, turn on Unified Engagement History Dashboards. Then, add the components to account, lead, contact, and opportunity record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <ul>
                <li><span>Salesforce <strong class="uicontrol">Enterprise</strong> and
                    <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next
                    <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span> and the Distributed Marketing add-on</li>

                <li><span>Salesforce <strong class="uicontrol">Enterprise</strong> and
                    <strong class="uicontrol">Unlimited</strong> Editions with any Marketing Cloud Engagement+ Edition</span> that includes the Distributed Marketing add-on</li>

                <li><span>Salesforce <strong class="uicontrol">Enterprise</strong> and
                    <strong class="uicontrol">Unlimited</strong> Editions with any Marketing Cloud Account Engagement Edition</span> that includes access to Marketing Cloud Next <strong class="uicontrol">Growth</strong> or
                  <strong class="uicontrol">Advanced</strong> Edition with the Sales Emails and Alerts add-on
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d47285e104">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47285e104 ">To turn on Unified Engagement History:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47285e104 ">System Administrator profile</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d47285e104 ">To install Marketing Performance Intelligence:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d47285e104 ">Data Cloud Architect AND Marketing Cloud Admin permission sets</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note To view unified engagement data from a specific business unit, a user must have a profile in that business unit. See [Business Units in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.bu_get_started_with_business_units.htm&type=5&language=en_US).

1. From Setup, in the Quick Find box, enter Unified Engagement.
2. Under Marketing Features, select **Unified Engagement History Dashboards**.
3. Turn on Unified Engagement History Dashboards.
4. Click **Set Up Permissions**.
5. From the Permission Sets page in Setup, assign permission sets to users to give them viewer access to unified engagement data. See [Assign Permission Sets for Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_perms_assign.htm&type=5&language=en_US).
    1. Assign the **View Unified Engagement History Dashboards** permission set.
    2. If you have Salesforce Foundations, assign the **Tableau Next Limited Viewer permission set**. For all other orgs, assign the **Tableau Next Included App Business User** permission set.
6. Deploy the [required marketing data kits](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_install_main.htm&type=5&language=en_US).
    
    The sales data kit includes certain data mappings that make Unified Engagement History Dashboards work. If you don’t deploy the sales data kit, manually configure the data mappings to continue dashboard setup.
7. [Install or update the Marketing Performance Intelligence app](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&type=5&language=en_US). This process can take several minutes to complete.
    
    If the install button is unavailable, Marketing Performance Intelligence is installed already.
8. Add the Unified Engagement History Dashboard component to the record pages. See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).

## Manually Configure Data Mappings

The sales data kit includes certain data mappings that make Unified Engagement History Dashboards work. If you manage customer identity outside of Salesforce, or want more control over which CRM data to bring into Data 360, and still want to set up Unified Engagement History Dashboards, you can manually configure these data mappings.

1. In Data Cloud, go to **Data Streams**, and then click **New**.
2. Select **Salesforce CRM**, and then click **Next**.
3. On the **View Bundles** tab, confirm your org, select **Sales**, and then click **Next**.
4. Verify that these fields are selected for each object.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <colgroup>
                <col style="width:33.33333333333333%">
                <col style="width:66.66666666666666%">
              </colgroup>
              <thead class="slds-text-title_caps ">
                <tr class="">
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47285e331">Object</th>
                  <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d47285e334">Fields</th>
                </tr>
              </thead>
              <tbody>
                <tr class="">
                  <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d47285e331 ">Account</td>

                  <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d47285e334 ">
                    <p>Id<br>
                      Name</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d47285e331 ">Contact</td>

                  <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d47285e334 ">
                    <p>Id<br>
                      Individual<br>
                      Name<br>
                      Account<br>
                      Title</p>
                  </td>

                </tr>
                <tr class="">
                  <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d47285e331 ">Lead</td>

                  <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d47285e334 ">
                    <p>Id<br>
                      Individual<br>
                      Name<br>
                      Converted Account</p>
                  </td>

                </tr>
              </tbody>
            </table>
5. Click **Next**.
6. Choose a data space and deploy.
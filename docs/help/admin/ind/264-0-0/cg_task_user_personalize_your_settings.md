---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 187b658db4c8f70d53cc38adc7ac12eda6a1de3f20295727fb99872883a3e61d
title: Set Up Your Landing Page and Personalize Your Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_user_personalize_your_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_user_personalize_your_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1b53373d6ce6e5a45fb86f941ea801f49d512563419757eb10bd0e998369f12
description: After you install the Consumer Goods offline mobile app, you can decide the look of your landing page. Based on your usage needs, your admin can assign and create cards for the User and Store cockpits. Based on the admin’s configuration, you can access the base, advanced, or both base and advanced features. Your admin can also include both the base and advanced features in the cockpit. You can also personalize the display options for the Consumer Goods Offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Set Up Your Landing Page and Personalize Your Settings

After you install the Consumer Goods offline mobile app, you can decide the look of your landing page. Based on your usage needs, your admin can assign and create cards for the User and Store cockpits. Based on the admin’s configuration, you can access the base, advanced, or both base and advanced features. Your admin can also include both the base and advanced features in the cockpit. You can also personalize the display options for the Consumer Goods Offline mobile app.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note

If you use the Consumer Goods Cloud Enhanced Platform Data Model, or you aren't sure which data model your org uses, see [Understand Retail Execution Data Models](https://help.salesforce.com/s/articleView?id=ind.cg_concept_understand_re_models.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13380e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e73 ">To personalize your settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e73 ">
              <p>CGCloud Sales User</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">CGCloud Retail Sales User AND CGCloud Retail User </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the Consumer Goods Cloud offline mobile app, tap ![More Options icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/consumer_goods_retail_user/images/cg_options_icon.png).
2. Tap **My Settings**.
3. From the Landing Page dropdown list, select one of the options as the landing page.
    
    - Main Menu: Access both the base and advanced options. This option is limited for developing and testing the Consumer Goods Cloud offline mobile app. We recommend that you don’t select this option as the landing page.
    - User Cockpit: Access the base features. Select this option if your project uses the Consumer Goods Cloud Base Model.
    - Advanced User Cockpit: Access the advanced features. Select this option if your project uses the Consumer Goods Cloud Enhanced Model.
4. Relaunch the app.
5. To personalize the display options for the app, on the Calendar and Theme tab, enter these details.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13380e163">Field</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13380e166">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13380e163 d13380e166 ">Visit Type</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e163 ">Default Visit Type</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e166 ">Default visit type that the system assigned to you.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13380e163 d13380e166 ">Call Calendar</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e163 ">Initial Time</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e166 ">Initial time of your roster.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e163 ">Standard Layout</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e166 ">
                  <p>Shows the agenda. The options include:</p>
                  <ul>
                    <li>Daily agenda with map: Shows the daily view with a map, which shows visit locations
                      for the selected day.</li>
                    <li>Weekly agenda: Shows the weekly view.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e163 ">Visit filter</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e166 ">
                  <p>Condition to show visits in the agenda. The options are:</p>
                  <ul>
                    <li>All: Shows all customer visits.</li>
                    <li>Open: Shows ongoing customer visits.</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e163 ">Show Calendar Week</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e166 ">Shows the current week in the calendar.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e163 ">Display Weekend</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e166 ">Shows the current weekend in the calendar. </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13380e163 d13380e166 ">Calendar Map Settings</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e163 ">Display Traffic</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e166 ">Shows traffic conditions in real time.</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e163 ">Display Route </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e166 ">Shows the route between two locations.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;" headers="d13380e163 d13380e166 ">Camera Settings</td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e163 ">Picture Profile</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e166 ">
                  <p>Defines the user-specific resolution and quality of the pictures that you captured
                    on a mobile device during a store visit. The options are: </p>
                  <ul>
                    <li>Small</li>
                    <li>Medium</li>
                    <li>M-Large</li>
                    <li>H-Large</li>
                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e163 ">Theme tab</td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d13380e166 ">
                  <p>Theme of your app.</p>
                  <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> To apply the new theme, restart your mobile
                        device.</div>
                    </div>
                  </div>
                </td>

              </tr>
            </tbody>
          </table>
6. To save your changes, tap **Back**.

- **[Picture Quality Resolution](https://help.salesforce.com/s/articleView?id=ind.cg_concept_user_picture_resolution.htm&release=264.0.0&type=5)**  
    Each picture quality value consists of three numeric values that are concatenated with a dash.
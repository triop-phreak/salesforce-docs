---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62283fc73d2940dd698ef02a69ba86a9d157d7e8f0a7d727fcf2799491b0810c
title: Set Up Marketing Performance Intelligence for Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_set_up_marketing_perf_for_bus.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_set_up_marketing_perf_for_bus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c02d9178673c2bfcee5230d4ab811977c0240f631e43f69661c789e773e5ecd0
description: To get detailed analytics, configure the Marketing Performance Intelligence app for a specific business unit. Get embedded reporting in your campaign records, and access a comprehensive dashboard with insights and trends about your overall marketing efforts.
products:
  - Marketing
release: "264"
---
# Set Up Marketing Performance Intelligence for Business Units

To get detailed analytics, configure the Marketing Performance Intelligence app for a specific business unit. Get embedded reporting in your campaign records, and access a comprehensive dashboard with insights and trends about your overall marketing efforts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d14209e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14209e69 ">To set up Marketing Performance Intelligence: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14209e69 ">
              <p>Marketing Cloud Admin </p>
              <p>AND</p>
              <p><span>Data Cloud Architect</span>
                permission sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Tableau Next Included App
                Business User</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note If you installed the Marketing Performance Intelligence app before creating business units or before Winter '26, update the app. First, remove the current version, and then reinstall the latest version.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_important.png)

Important You can't install the Marketing Performance Intelligence app for an inactive business unit. When a business unit is deactivated, Marketing Performance Intelligence dashboards can no longer be viewed for that business unit.

1. From Setup, in the Quick Find box, enter Business Units and select **Business Units**.
2. From the Business Units page, select a business unit.
3. Click **Marketing Performance Intelligence**.
4. Confirm these prerequisites:
    1. You installed the [required marketing data kits](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_install_main.htm&language=en_US&type=5).
    2. To personalize marketing content with data, you [set up Personalization](https://help.salesforce.com/s/articleView?id=mktg.mc_pers.htm&language=en_US&type=5).
    3. To include web tracking data in reports, such as custom tracked link activity, you [configured web tracking](https://help.salesforce.com/s/articleView?id=mktg.mktg_consent_tracking_parent.htm&language=en_US&type=5).
5. In the Install Marketing Performance Intelligence section, click **Install**.
    
    You can monitor the install progress on the new Marketing Performance Intelligence tab. To view the success or failure messages for your installation, under Monitoring, click the **Event** name.
6. Assign the **Tableau Next Included App Business User** permission set to any users who require access to the marketing performance data.
    
    See [Assign Marketing Permission Sets](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_perms_assign.htm&language=en_US&type=5).
7. In the Marketing app, go to the **Marketing Performance Intelligence** tab to view the main dashboard and confirm that your install is complete.
8. Repeat steps 1–7 for each business unit.

To learn more about Marketing Performance Intelligence dashboards, see [Measure Success](https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting.htm&language=en_US&type=5).
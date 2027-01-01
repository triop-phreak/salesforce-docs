---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb34c014d1eb817011d477b7743d72a736e08810bdc2fae23c69a3a30cb1f5c0
title: Add Patient Support Programs Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_patient_services_program_analytics_add_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_patient_services_program_analytics_add_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b14c1290d1a3d9c3416bbf9fd16564ce653e69bb15e70de1eaeaae474fd69800
description: After your Patient Support Program Analytics app is installed, add analytics dashboards for your program leads and patient services reps to gain real-time insights into program performance. The dashboards provide a clear view of patient enrollment and adherence, which helps program leads optimize operational efficiency and resource allocation. The data also help reps proactively intervene and personalize support, and drive better patient outcomes.
products:
  - Life Sciences
release: "264"
---
# Add Patient Support Programs Analytics Dashboards

After your Patient Support Program Analytics app is installed, add analytics dashboards for your program leads and patient services reps to gain real-time insights into program performance. The dashboards provide a clear view of patient enrollment and adherence, which helps program leads optimize operational efficiency and resource allocation. The data also help reps proactively intervene and personalize support, and drive better patient outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33826e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33826e67 ">To add Patient Services Program Analytics dashboards:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33826e67 ">
              <p>Data Cloud Architect</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Any admin or design time user permission set in Life Sciences Cloud</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you add analytics dashboards, make sure that you [Install Patient Support Programs Analytics App](https://help.salesforce.com/s/articleView?id=ind.lsc_patient_services_program_install_analytics_app.htm&release=264.0.0&type=5 "After your Patient Support Program Analytics data is ingested into Data 360, you’re ready to install the app to help you get insights on all your patient support programs in Life Sciences Cloud.").

1. From the App Launcher, find and select **Patient Support Programs**.
2. On home page, Click **Setup**, and select **Edit Page**.
3. Place the Tableau Next Dashboard component at an appropriate spot.
4. In Dashboard, find and select **Program Lead Analytics**.
5. Under the Set Component Visibility section, click **Add Filter**.
6. In Field, click **Select**.
7. On the Select Field window, from the dropdown, select **User**, then select **Profile**, then select **Name**, and then click **Done**.
8. Select **Equal** as operator, and enter the name of profile of your program lead as value.
9. Click **Done**.
10. Place another Tableau Next Dashboard component at an appropriate spot.
11. In the Dashboard search field, find and select **Patient Services Rep Analytics**.
    
    Optionally, you can customize the visibility of individual dashboard.
12. Save your changes, and activate the page.

#### See Also

- [_Salesforce Help_: Create an App Home Page with the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_app_page.htm&language=en_US)
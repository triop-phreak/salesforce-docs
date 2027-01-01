---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d838830efd5e98bf2dd278446240943a7f3d3657de8e8676fb9d1eeba64892a
title: Set Up the Home Health Visits Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_visits_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_visits_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6139cbce95b0d56c3033bec3d1acd73a0b6bc81b08551ea9ee04ed5d548c8a4
description: Place the Home Health Visits Lightning component on the Person Account record pages. The component is available on the Service Resource record page by default.
products:
  - Health
release: "264"
---
# Set Up the Home Health Visits Component

Place the Home Health Visits Lightning component on the Person Account record pages. The component is available on the Service Resource record page by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud and the Home Health Add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195563e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195563e63 ">To update pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195563e63 ">
              <p>Health Cloud Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Open an existing person account record and select **Edit Page** in the **Setup** menu.
2. Place the **Home Health Visits** component at an appropriate spot.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)
    
    Tip We recommend creating a tab to place this component in.
3. Save your changes.
4. To view the properties panel, select the component you placed on your page layout.
5. To show the patient card on the component in the Account record page, select **Show patient card**.
6. To assign a custom color for a visit status, enter the status and the color code in the Visit Status 1 and Visit Status 1 Color fields, respectively. Similarly, assign colors for up to 10 statuses by using the relevant fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note Enter a valid hex color code. For example, use #FF0000 for the Scheduled status. Make sure that you assign unique colors for each visit status.
7. Add more fields to the calendar and list view of the Person Account page.
    1. In Account Page: Additional Visit Calendar Fields, click **Select**, move the required fields to the Selected section, and click **OK**.
    2. In Account Page: Additional Visit List Fields, click **Select**, move the required fields to the Selected section, and click **OK**.
8. Click **Activation**.
9. Click **App Default** and click **Assign as App Default**.
10. Select **Home Health** and click **Next**.
11. Select **Desktop** and click **Next**.
12. Save your assignments.
13. Configure the component on the Service Resource page layout.
    1. Open an existing service resource record and select **Edit Page** in the Setup menu.
    2. To view the properties panel, select the Home Health Visits component that’s added by default to the page layout.
14. Add more fields to the calendar and list view of the Service Resource page.
    1. In Service Resource Page: Additional Visit Calendar Fields, click **Select**, move the required fields to the Selected section, and click **OK**.
    2. In Service Resource Page: Additional Visit List Fields, click **Select**, move the required fields to the Selected section, and click **OK**.
15. Save your changes.
16. Add custom actions to the Service Appointment object. For example, you can create quick actions to update an appointment’s status or assign a resource. See [Create Object-Specific Quick Actions](https://help.salesforce.com/s/articleView?id=platform.creating_object_specific_actions.htm&type=5&language=en_US).
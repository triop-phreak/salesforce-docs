---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a44757841976192a6b9623535d3726232108ab8f2b389565fd3639a7ab3d579
title: Set a Default List View for the Field Service Mobile App for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_set_default_listview_for_mobile_app_for_hc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_set_default_listview_for_mobile_app_for_hc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80fbd3b5b44b57c8bbdccc3ee5e0a071383ad5c97f7ba0f07f78322e1c5cbb98
description: Set a default Service Appointments list view for your mobile users, so they see the most relevant Service Appointments when they log in.
products:
  - Health
release: "264"
---
# Set a Default List View for the Field Service Mobile App for Health Cloud

Set a default Service Appointments list view for your mobile users, so they see the most relevant Service Appointments when they log in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63012e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63012e66 ">To edit Field Service Mobile Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63012e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Before you begin, create a Service Appointments list view—for example, Service Appointments this month—to use as the default list view for mobile users. See [Create a List View](https://help.salesforce.com/s/articleView?id=xcloud.customviews_create_parent.htm&type=5&language=en_US) for more information.

1. From Setup, in the Quick Find box, enter Field Service Mobile Settings, and then select **Field Service Mobile Settings**.
2. Click ![Dropdown button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/actions_button.png) next to Field Service Mobile Settings, then click **Show Details**.
3. Under **Customization**, click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/hc_edit.png) next to Default List View Developer Name, and add the API name of the list view you want as the default.
4. Save your work.
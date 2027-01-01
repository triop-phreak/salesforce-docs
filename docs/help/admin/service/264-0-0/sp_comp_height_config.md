---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d46811ff08f5d381a970571d394e11d60c78f2e5bc5a6021d04fd3b79c5a1bf4
title: Configure the Component Height
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_comp_height_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_comp_height_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d17a54ada00aa56348bbd5e2a4b4b5a1ad8fd705fb9579d46548039cb2026733
description: Configure the height of the Service Assistant component on a record page to fit your service reps' screens and page layout.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Configure the Component Height

Configure the height of the Service Assistant component on a record page to fit your service reps' screens and page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported
                editions</a></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <a name="sp_comp_height_config__d869e61"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_comp_height_config__d869e61" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Service Assistant for Case, Messaging, and Voice</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92500e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92500e76 ">To configure the component height:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92500e76 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Service Planner Builder permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

By default, the component grows with its content up to 640 pixels tall before requiring reps to scroll. You can set a larger height to display more of the plan without scrolling on larger monitors, or choose a smaller height to leave room for other page components.

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. From Lightning Pages, open a case, messaging, or voice Record Page that contains the Service Assistant component, and then click **Edit**.
3. Select the Service Assistant component.
4. In the Adjust Max Height field of the properties pane, enter a value from 500 to 1000.
    
    ![Maximum height setting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_height.png)
5. Save your changes, and activate the page if needed.
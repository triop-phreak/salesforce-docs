---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c76f8024c0735ad7684c71329d1d4475bce63de0ef695e2fe4bc5525a8a38b41
title: Configure Auto-Scroll
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_comp_scroll_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_comp_scroll_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd27697e1986a3db5e0dd12148ccbfd0cc806b6fca1ab6e997ec56be1ac785dc
description: Configure Service Assistant to automatically scroll to the latest case feed updates as they appear.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Configure Auto-Scroll

Configure Service Assistant to automatically scroll to the latest case feed updates as they appear.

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
              <a name="sp_comp_scroll_config__d270e61"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_comp_scroll_config__d270e61" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8888e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8888e79 ">To configure auto-scroll:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8888e79 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Service Planner Builder permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Auto-scroll is enabled by default for the component so service reps immediately see the new content, such as when a new plan step is generated. Turn off auto-scroll if reps prefer to review earlier steps without the component automatically moving them to the latest plan information as new updates arrive.

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. From Lightning Pages, open a case, messaging, or voice Record Page that contains the Service Assistant component, and then click **Edit**.
3. Select the Service Assistant component.
4. To disable auto-scroll, in the properties pane, deselect **Auto-scroll to new messages**.
    
    ![Maximum height setting](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_auto-scroll.png)
5. Save your changes, and activate the page if needed.
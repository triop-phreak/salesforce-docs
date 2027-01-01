---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7fbcc167b099883cebaeebfcc36519b0b7abf842e9bba58185856b3564a1046
title: Configure the Component Header
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_comp_header_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_comp_header_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cd151272dbe290ea99111def7ed86babafdcb53fcc20a6601f5639b18fdaa587
description: Change the header of the Service Assistant component to a name that matches your company's terminology and branding.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Configure the Component Header

Change the header of the Service Assistant component to a name that matches your company's terminology and branding.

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
              <a name="sp_comp_header_config__d648e61"><!-- --></a><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" id="sp_comp_header_config__d648e61" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span> This article applies to:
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63178e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63178e76 ">To configure the component header:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63178e76 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Service Planner Builder permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

By default, the component header is Service Assistant. You can change the header to a name that fits your company's terminology or branding. The header name also appears in each plan step.

1. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
2. From Lightning Pages, open a case, messaging, or voice Record Page that contains the Service Assistant component, and then click **Edit**.
3. Select the Service Assistant component.
4. In the Header field of the properties pane, enter a name for the component.
    
    ![Header field in the Service Assistant properties pane, highlighted, with the default value "Service Assistant (Default)"](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_header.png)
5. Save your changes and activate the page if needed.

When you save your changes, the component header and all plan steps list your new name.

![Service Assistant component with the custom header "Travel Assist Agent" shown at the top of the component and on the plan step, next to the Header field in the properties pane](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_comp_header_config.png)
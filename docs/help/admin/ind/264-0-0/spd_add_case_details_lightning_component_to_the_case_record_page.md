---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a028abc42c0863a6165f3fb07c45df3192bf74882db5daf891ce2fdd380e96bf
title: Add the Case Details Lightning Component to the Case Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/spd_add_case_details_lightning_component_to_the_case_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.spd_add_case_details_lightning_component_to_the_case_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0b4b6fd122c1347c66d16be2de6385481515e4c4f81eb814d701688a02606f47
description: To show your agents all the data attributes associated with a service process request for a case, add the Case Details Lightning component to the case record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add the Case Details Lightning Component to the Case Record Page

To show your agents all the data attributes associated with a service process request for a case, add the Case Details Lightning component to the case record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions with the Industry Service Excellence licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2035e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2035e60 ">To view, create, and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2035e60 ">Customize Application AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2035e60 ">To use Service Process Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2035e60 ">
              <p>Industry Service Excellence permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ind.spd_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Service Process Studio and learn how to assign them.">Other required object
                  permissions</a></p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Setup, go to **Object Manager**.
2. In the Quick Find box, enter Case, and then select **Case**.
3. Click **Lightning Record Pages**, and then select **Case Record Page**.
4. Click **Edit**.
5. In the **Components** tab, locate the **Case Details** component and drag it onto the record page.
6. Save your changes, and then activate the page, if necessary.

The Case Details component renders data according to the sections and data attributes that you configured for a service process in Service Process Studio.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/images/icon_example.png)

Example Consider a service process request for which you configured the sections and data attributes in Service Process Studio as shown in this example.

![Data Attributes For a Service Process Request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/fsc_attributes_report_fraud_request.png)

When a case is created for the service process request, the Case Details component renders data as shown in this example.

![Case Details Component For Service Process Request](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-service_process_studio-264-0-0-production-enus/49982c28-aadd-4671-9681-db2c642bf0bc/service_process_studio/images/fsc_case_details_component.png)
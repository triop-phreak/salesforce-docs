---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4f33c474a14ead236ab04a966d365cf37eaad891fd209bae3f459e697de457ce
title: Enable Einstein Classification Apps
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/cc_service_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.cc_service_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a97594a3bd36ae917e8207299a6f3e3b24ceb3f3f1ab89472e4003441365a7b
description: To get started, enable Einstein Classification Apps in Setup.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Enable Einstein Classification Apps

To get started, enable Einstein Classification Apps in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14432e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14432e58 ">To build and manage Einstein Case Classification and Einstein Case Wrap-Up:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14432e58 ">
              <p>View Setup</p>
              <p>AND</p>
              <p>Customize Application</p>
              <p>AND</p>
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Edit on cases OR Modify All Data</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Einstein Classification in the Quick Find box, and then select **Einstein Classification**.
2. If you’re using the Try Einstein version, click **Review Terms** to review and accept the Main Services Agreement.
3. To enable the classification apps, click the toggle. Enabling can take a few minutes.

![Setup screen with classification apps enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/case_classification/cc_service_enable.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note If you disable classification apps, you must rebuild your models the next time you enable them.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d27ea0c2add4c18fedafd801fbd19dbb33d4888009de5808adebff9c514e719
title: Deploy the Patient Support Programs Analytics Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_patient_services_program_deploy_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_patient_services_program_deploy_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d46a83300e21d8e787bd95563e915835e4cb43246247b71053a771ba71c26337
description: Create data streams from a data kit to connect your Salesforce org to Data 360. Data streams help you install data bundles which contain stream source objects.
products:
  - Life Sciences
release: "264"
---
# Deploy the Patient Support Programs Analytics Data Kit

Create data streams from a data kit to connect your Salesforce org to Data 360. Data streams help you install data bundles which contain stream source objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173612e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173612e68 ">To deploy the data kit components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173612e68 ">Data Cloud Architect</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Data Cloud**.
2. Select **Data Streams**.
3. Click **New**.
4. Select **Salesforce CRM**, and then select **Next**.
5. Under Custom Bundles, select **Life Sciences Cloud Data Bundle**.
6. Select **Next**.
7. Select **Default** as your data space, and select **Next**.
8. Verify the objects under your selected bundle, and select **Next**.
9. Verify the fields associated with the objects in the bundle, and select **Next**.
10. Verify that the data model objects for the selected bundle are available and select **Deploy**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5326c61f8b207e519ff64eae614b142f9bf43324dd384bf9e2cb0f6807047cb6
title: Create Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/create_data_streams.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.create_data_streams.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b0c4a82582c6afd21699d746920befbb9e5479ff67e75d2ed8a8ba8b7625521
description: Create data streams to pull information from your Salesforce org into Data 360 using the deployed Service bundle.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Create Data Streams

Create data streams to pull information from your Salesforce org into Data 360 using the deployed Service bundle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">LWR</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US&amp;type=5" target="_blank">Aura</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13169e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13169e79 ">To create a data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13169e79 ">Data 360 Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13169e79 ">To access Data 360 Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13169e79 ">System admin profile OR Data 360 Architect permission set </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Data 360**.
2. In Data 360, go to the **Data Streams** tab and click **New**.
3. Select the **Salesforce CRM** data source and click **Next**.
4. Select your connected Salesforce org.
5. Select **Data Bundles**, select the **Service data bundle**, and click **Next**.
6. Select the default data space and click **Next**.
7. Deploy your data stream
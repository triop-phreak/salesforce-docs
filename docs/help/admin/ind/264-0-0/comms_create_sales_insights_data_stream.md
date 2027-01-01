---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b48e7844805fc623c8d09fdbeefcfea52e84b4b20d198c7d0b45bc8921c36eb
title: Create Communications Sales Insights Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_sales_insights_data_stream.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_sales_insights_data_stream.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 835605d178b5269c18df88cc4e0a2af0e4cfc938af524e8a2d78034ed2158c5a
description: To build analytics for Communications Sales Insights, establish a data stream that ingests your ordering, quoting, and sales data into Data 360.
products:
  - Communications
release: "264"
---
# Create Communications Sales Insights Data Streams

To build analytics for Communications Sales Insights, establish a data stream that ingests your ordering, quoting, and sales data into Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with Communications Cloud Advanced and Agentforce for Communications.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16412e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16412e69 ">To create data streams:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16412e69 ">
              <p>Data Cloud Admin</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Data Cloud Architect</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Data Streams**.
2. Select **New**.
3. Select **Bundle** as the data stream type.
4. Select **Communications Sales Insights** directly if you use the Salesforce Platform. Select **Communications Sales Insights** from the **Custom Bundles** section if you use a managed package.
5. Follow the prompts to complete the data stream.

Your new data stream appears in the Data Streams list with a status of Active.
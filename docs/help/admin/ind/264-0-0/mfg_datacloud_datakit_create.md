---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73007b1eb3f01de438732837c338c1ef7fcc04c22bbd4c5016137aca0ef9070c
title: Create Your Own Manufacturing Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_datacloud_datakit_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_datacloud_datakit_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d91ae464c2b1a4e8eb11dff42f9e45748497098a151721ae202230b131309247
description: Create your own data kit to test your configurations in a development org or if the predefined Manufacturing data kit doesn’t meet your needs. For example, create a data kit and add data streams that map custom objects in Manufacturing Cloud. Or, add calculated insights that aggregate metrics that your company uses in its operations.
products:
  - Manufacturing
release: "264"
---
# Create Your Own Manufacturing Data Kit

Create your own data kit to test your configurations in a development org or if the predefined Manufacturing data kit doesn’t meet your needs. For example, create a data kit and add data streams that map custom objects in Manufacturing Cloud. Or, add calculated insights that aggregate metrics that your company uses in its operations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92052e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92052e72 ">To use <span>Data 360</span> for Manufacturing Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92052e72 ">
              <p>Salesforce org: Manufacturing Cloud</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you create a data kit, make sure that you create the data streams and the calculated insights.

1. Go to **Data Cloud Setup**.
2. In Tools, click **Data Kits**.
3. Click **New**.
4. Name the data kit, and if necessary, add a description.
5. Save your changes.
6. Add data streams to your data kit.
    
    To add data streams to a data kit, you create a data steam bundle. A data stream bundle is a collection of data streams.
    
    1. In the Data Streams section, click **Add**.
    2. Choose a connector type.
    3. Name the data stream bundle, and if necessary, add a description.
    4. Select the data streams to add to the data stream bundle.
        
        All data stream related objects and relationships are included in the bundle.
    5. Click **Next**.
    6. Select related objects and relationships to add to the data stream bundle.
    7. Save your changes.
7. Add data model objects to your data kit.
    1. In the Data Models section, click **Add**.
    2. Select the data model objects to be added to the data kit, and save your changes.
8. Add calculated insights to your data kit.
    1. To add calculated insights, in the Calculated Insights section, click **Add**.
    2. Select the calculated insights to be added to the data kit, and save your changes.
9. Add other items as necessary.
10. Publish your data kit as package.
    1. After you add all items, click **Publish**.
    2. Click **Open Package Manager.**
    3. Click **New**.
    4. Enter a package name.
    5. Select a language.
    6. If needed, specify the other details.
    7. Save your changes.
        
        Your data kit is created.

You can deploy this data kit as a package to any target org.
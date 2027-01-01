---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69e0d0f6be996da872d3215dbcbf12f84ff5427f4b1b1b8be3e84f67c4ade05e
title: Create Your Own Automotive Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_create_own_datakit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_create_own_datakit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4b5add785a5a5e71faf05732e4c35bc6659760ce8fd25eb6778210dac70515a
description: You can create your own data kit and add data streams and calculated insights to it if you don’t want to use the predefined Automotive data kit. For example, you can create data streams to map the custom objects in Automotive Cloud that your company uses to the data model objects in Data Cloud, or you can create calculated insights based on your requirements. For such scenarios, create a data kit to add your own data streams and calculated insights.
products:
  - Automotive
release: "264"
---
# Create Your Own Automotive Data Kit

You can create your own data kit and add data streams and calculated insights to it if you don’t want to use the predefined Automotive data kit. For example, you can create data streams to map the custom objects in Automotive Cloud that your company uses to the data model objects in Data Cloud, or you can create calculated insights based on your requirements. For such scenarios, create a data kit to add your own data streams and calculated insights.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126847e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126847e63 ">To use Data Cloud for Automotive Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126847e63 ">
              <p>Salesforce org: Automotive Cloud</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Data Cloud org: Data Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that you create the data streams and the calculated insights before you create a data kit.

1. Go to Data Cloud Setup.
2. In Tools, click **Data Kits**.
3. Click **New**.
4. Name the data kit, and add a description, if necessary.
5. Save your changes.
6. To add data streams to your data kit, click **Add** under Data Streams.
7. Name the data stream bundle, and select the data streams.
    
    All data stream related objects and relationships are included in the bundle.
8. Click **Next**.
    
    Review and confirm the data stream bundle details.
9. To add data model objects, click **Add** under Data Models.
10. To add calculated insights, click **Add** under Calculated Insights.
11. Save your changes.
12. Publish the data kit.

Your data kit is created. You can now publish it in Package Manager. Deploy the data kit as a package to any target org of your choice.
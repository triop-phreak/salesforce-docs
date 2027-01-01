---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92f1824627511c8355d046ec205272feaf195c80fb1e538bb209a51cc3e5bd9e
title: Import Collections and Recovery Data into Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_risk_score_upload_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_risk_score_upload_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff7376bfb1ffee154486fbaf812e7bc481154cd6405f9d0b1fb7645cd3d3af93
description: You can upload Collections data from your Salesforce Org into Data 360 by creating data streams. Collections Data Kit contains the prebuilt data streams that help you set up data streams.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Import Collections and Recovery Data into Data 360

You can upload Collections data from your Salesforce Org into Data 360 by creating data streams. Collections Data Kit contains the prebuilt data streams that help you set up data streams.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2345e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2345e73 ">To create data streams: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2345e73 ">Data Cloud Admin</td>

          </tr>
        </tbody>
      </table>

1. Create a data stream by using Collections Bundle.
    1. From the App Launcher, find and select **Data Cloud**.
    2. On the Data Streams tab, click **New**.
    3. Select **Salesforce CRM** as the connected source, and click **Next**.
    4. In the Standard Data Bundles section, select **Collections Bundle**.
    5. Review the data fields, and click **Next**.
    6. Click **Deploy**.
2. If you have data in Data 360 in other orgs, you can import that data by [setting up a CRM Salesforce Org connection](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up_crm_connection.htm&language=en_US).
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbffeb7bb48560dc84902161500bdfaafffa92c3d51316a583f9b43fd6e0ca80
title: Connect Account Engagement to Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcae_data_cloud_add_business_units.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_add_business_units.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f7766c9f6a6554e6f85a7319530fb743acdbd80f7fe2c77778adb137f53230b
description: To ingest your prospect engagement data, connect your Account Engagement business units to Data 360.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Connect Account Engagement to Data 360

To ingest your prospect engagement data, connect your Account Engagement business units to Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Account Engagement</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d57057e76">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57057e76 ">To create a list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57057e76 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57057e76 ">To create a segment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57057e76 ">
              <p>One of these permission sets: </p>
              <ul>
                <li><span>Data Cloud Architect</span></li>

                <li>Data Cloud Activation Manager</li>

                <li>Data Cloud Activation Specialist</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note Learn more about available [Data 360 standard permission sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&language=en_US).

1. From Setup, in the Quick Find box, enter Data Cloud.
2. Under Account Engagement, select **Data Cloud Integration**.
3. Click **Get Started**.
4. Add the Account Engagement business units that you want to connect to the Selected Business Unit column, and then click **Done**.
    
    You can only connect business units that are associated with your Data 360 instance. You can add or remove business units later.

After your business units are connected, [configure the Data 360 connector in Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.mcae_data_cloud_configure_connector.htm&language=en_US).
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7db5e8621b3fef06c639d530dab42f754f4a9e84734f10bc744dccc65505ed0
title: Create a Snowflake V2 Data Share Target
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_data_share_target_snowflakev2.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_snowflakev2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70b3e9c4fe69b5d7ead4718cb813feafab97a0149b721d2b5b8d8dc2ca26820d
description: Create a Snowflake V2 data share target in Data 360 to establish connectivity with a Snowflake account.
products:
  - Data 360
release: "264"
---
# Create a Snowflake V2 Data Share Target

Create a Snowflake V2 data share target in Data 360 to establish connectivity with a Snowflake account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d31851e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d31851e72 ">To create a data share target:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d31851e72 ">
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In Data Cloud, on the Data Share Target tab, click **New**.
2. For the connection type, select **Snowflake V2**, and click **Next**.
3. Enter these details.
    
    - Label - The display name of the data share target. There’s no character limit.
    - API Name - This field is auto-populated to match the label name, but you can use a different name.
    - Enrollment ID - Snowflake returns this value when you create the corresponding connection. For more information, see [Snowflake documentation](https://docs.snowflake.com/en/user-guide/data-integration/zero-copy/salesforce/setup).
4. Enter a description for the data share target and click **Save**.
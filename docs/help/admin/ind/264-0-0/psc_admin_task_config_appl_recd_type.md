---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5986d9a29de636016c0892bd88587e8d4205675f261705c9894b9967816d6346
title: Configure Application Record Types for Public Sector Usage Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_task_config_appl_recd_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_config_appl_recd_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cce28e288da520a056c7814d3fc8c2c40d5e23035d322b514c9144a07f2dc1a3
description: Keep an eye on costs by creating and using application record types to track how many applications you process for constituents.
products:
  - Public Sector
release: "264"
---
# Configure Application Record Types for Public Sector Usage Tracking

Keep an eye on costs by creating and using application record types to track how many applications you process for constituents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79148e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79148e63 ">To create or change record types: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79148e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Costs associated with using Public Sector depend on the number of applications you process, so it’s important to keep track of the number to reduce surprises. Configuring application record types involves mapping your usage type with the application type and record type. For example, in a licensing and permitting scenario, business license applications might have the record types Fire Permit and Building Permit. For Emergency Program Management, a business license application record type might be Reopening Permit.

By default, Public Sector maps record types to the Public Sector Application Forms (License and Permit Management) application type unless you specifically map them to another usage type, such as Benefit Assistance, Composable Case Management, or Others (Emergency Program Management). So if you’re using both the License and Permit Management and the Emergency Program Management apps and you don’t configure application record types for usage tracking, all processed applications are counted under License and Permit Management, which can drive up your costs.

To track usage-based pricing, define application record types for business and individual license applications for the License and Permit Management and Emergency Program Management apps.

1. From Setup, in the Quick Find box, search Usage Based Pricing and then select **Usage Based Pricing**.
2. Click **New Application RecordType Config**.
3. For Label, enter a descriptive name for the record.
4. Select the Application Usage Type that represents what you’re configuring. For example, for licensing and permit management, select **Public Sector Application Forms**.
5. For Object Name, select **Business License Application** or **Individual Application**.
6. For Record Type Name, enter the name of a Business License Application or Individual Application record type.
7. Save your changes.

#### See Also

- [Configure Application Record Types for Grantmaking](https://help.salesforce.com/s/articleView?id=ind.psc_config_appl_recd_type_grantmaking.htm&type=5&language=en_US)
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba3a0a61d5f4b88d40692f4857cf9cf832ab046c9998c474fcb02c128e0aa4c9
title: Share Data with Snowflake V2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_access_data_from_snowflakev2.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_access_data_from_snowflakev2.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76d070522fd57903c3314021b846965e7bf45ccfe581b80bcd3d2ceed9243bef
description: Share Data 360 data with Snowflake using the Snowflake V2 connector. Create a data share target, link data shares, and migrate legacy targets.
products:
  - Data 360
release: "264"
---
# Share Data with Snowflake V2

Share Data 360 data with Snowflake using the Snowflake V2 connector. Create a data share target, link data shares, and migrate legacy targets.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If you have an existing data share linked to a legacy Snowflake data share target, migrate it to a Snowflake V2 data share target. For more information, see [Migrate Data Shares with Legacy Snowflake Data Share Target](https://help.salesforce.com/s/articleView?id=data.c360_a_migrate_data_shares_legacy_snowflake.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d61064e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61064e79 ">To share data with Snowflake V2:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61064e79 ">
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Identify the Data 360 objects you want to access and create a data share in Data 360.
    
    For more information, see [Create a Data Share](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_shares.htm&release=264.0.0&type=5 "Select the Data 360 objects that you want to include in a data share to share with an external system.").
2. To establish connectivity with a Snowflake account, create a data share target in Data 360.
    
    For more information, see [Create a Snowflake V2 Data Share Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_snowflakev2.htm&release=264.0.0&type=5 "Create a Snowflake V2 data share target in Data 360 to establish connectivity with a Snowflake account.").
3. To make the Data 360 objects accessible in Snowflake, link the data share with the data share target.
    
    For more information, see [Link or Unlink Data Shares and Data Share Targets](https://help.salesforce.com/s/articleView?id=data.c360_a_link_data_shares_with_data_share_target.htm&release=264.0.0&type=5 "Link data shares with a data share target to make them available to an external system. You can also unlink a data share from a data share target.").
4. In Snowflake, accept the share and create a database to query shared views.
    
    For more information, see [Snowflake documentation](https://docs.snowflake.com/en/user-guide/data-integration/zero-copy/salesforce/explore-data-products#list-shared-data-products).

- **[Create a Snowflake V2 Data Share Target](https://help.salesforce.com/s/articleView?id=data.c360_a_create_data_share_target_snowflakev2.htm&release=264.0.0&type=5)**  
    Create a Snowflake V2 data share target in Data 360 to establish connectivity with a Snowflake account.
- **[Migrate Data Shares with Legacy Snowflake Data Share Target](https://help.salesforce.com/s/articleView?id=data.c360_a_migrate_data_shares_legacy_snowflake.htm&release=264.0.0&type=5)**  
    Move data shares that are linked to a legacy Snowflake data share target to a Snowflake V2 data share target. Verify that data sharing works before you unlink the legacy target.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 460d311b11863bbfc19796c54919f4472256f884626db9edbc5aa16d3d713750
title: Provider Search Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_provider_search_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_provider_search_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e7d3e6b81d583362dd35c5e74d10162324479319506746bc5df652d2592cbd7
description: Before you set up provider search, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Provider Search Prerequisites

Before you set up provider search, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65900e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65900e60 ">To enable criteria-based search and filter and data pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65900e60 ">Customize Application AND Data Pipelines Base User</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65900e60 ">To activate data integration rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65900e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

## Assign Permissions for Provider Search

1. Assign these permission sets to admins who configure provider search.
    
    - Criteria-Based Search and Filter
    - Program and Benefit Management Access
    - Provider Management Access
    - Public Sector Access
    - Data Pipelines Base User
    
    Alternatively, assign the admins the Public\_Sector\_Solutions\_Admin permission set group to assign them the required permission sets. The permission set group also provides access to additional common features that the admins can set up for users.
2. Assign these permission sets to caseworkers who use provider search.
    
    - Criteria-Based Search and Filter
    - Program and Benefit Management Access
    - Provider Management Access
    - Public Sector Access
    
    Alternatively, assign the users the Social\_Program\_Management\_Caseworker permission set group to assign them the required permission sets. The permission set group also provides access to additional common features.

See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.") and [View and Assign Permission Set Groups in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_view_and_assign_permission_set_groups.htm&release=264.0.0&type=5 "Use permission set groups to assign users the permission sets they require based on their persona or job function.").

#### See Also

- [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.")

## Enable Provider Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65900e221">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65900e221 ">To enable provider management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65900e221 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Provider Management, and then select **Provider Management Settings**.
2. Turn on Provider Management: Let users manage a network of providers, their facilities, and their specialties.
3. Turn on View Healthcare Details: Let users see healthcare-specific details for providers.

## Enable Program and Benefit Management

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65900e291">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65900e291 ">To enable program and benefit management settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65900e291 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Benefit, and then select **Program and Benefit Management Settings**.
2. Turn on Create and manage your programs, benefits, and goals.
3. Select **Benefit Disbursement Settings**, and then turn on Create and manage benefit disbursements.

## Enable Criteria-Based Search and Filter and Data Pipelines

1. From Setup, in the Quick Find box, enter Criteria, and then select **Criteria-Based Search and Filter**.
2. Turn on **Criteria-Based Search and Filter**.
3. From Setup, in the Quick Find box, enter Data Pipelines, and then select **Get Started**.
4. Turn on **Data Pipelines**.

## Enable Geocodes for Account Shipping Address

To allow users to specify distance parameters when they search for providers, populate the Facility Address Latitude and Facility Address Longitude fields on the Benefit Provider Searchable Field object. The Data Processing Engine definition maps Facility Address Latitude and Facility Address Longitude to the Shipping Latitude and Shipping Longitude fields on Account. Turn on the data integration rule that adds geocodes to the Shipping Address field on accounts. Data Processing Engine copies the coordinates for a facility’s shipping address to Facility Address Latitude and Facility Address Longitude.

1. From Setup, in the Quick Find box, enter Data Integration, and then select **Data Integration Rules**.
2. Click **Geocodes for Account Shipping Address**.
3. Click **Activate**.
    
    The data integration rule updates account records with geocodes.
    
    When you run the Data Processing Engine definition to compile provider data in the Benefit Provider Searchable Field object, the Shipping Latitude, Shipping Longitude, Facility Address Latitude, and Facility Address Longitude fields can cause numeric overflow in sfdcDigest. To ensure that Data Processing Engine runs successfully, use Data Manager to change the scale value for these fields.
4. From the App Launcher, find and select **Data Manager**.
5. Click **Connections**.
6. Select **SFDC\_Local** or a custom connection.
7. In the Object column, click **Account**.
8. In the Columns tab, in the Shipping Latitude column, and click ![pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/pencil_icon.png).
9. In the Shipping Latitude pane, for Scale, enter 14. Then, close the pane.
10. Change the Shipping Longitude scale to 14, as well.
11. Save your work.
12. Repeat the steps to set the scale to 14 for Facility Address Latitude and Facility Address Longitude on the Benefit Provider Searchable Field object.
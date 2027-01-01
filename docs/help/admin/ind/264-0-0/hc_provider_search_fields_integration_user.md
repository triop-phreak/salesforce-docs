---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65b09c7dd6b1c42c9e318e8ba7fae92fb6cf3d521c9bda213780c41fff3253d5
title: Assign the Permissions Required to Sync Provider Search Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_provider_search_fields_integration_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_provider_search_fields_integration_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fe1bd1af53d919a2c5d1669984ea79956f3e0048841b9083b0c70adeb778dd7
description: Provider Search uses a Data Processing Engine definition to create and refresh data in Care Provider Searchable Field records. To ensure that the definition runs smoothly, assign the required field access to the Analytics Cloud integration and system administrator users.
products:
  - Health
release: "264"
---
# Assign the Permissions Required to Sync Provider Search Data

Provider Search uses a Data Processing Engine definition to create and refresh data in Care Provider Searchable Field records. To ensure that the definition runs smoothly, assign the required field access to the Analytics Cloud integration and system administrator users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29335e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29335e66 ">To use Data Processing Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29335e66 ">Data Pipelines Base User permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29335e66 ">To enable Data Pipelines:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29335e66 ">Customize Application user permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29335e66 ">To edit field level access on provider management Health Cloud Objects</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29335e66 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

Health Cloud uses the Data Processing Engine to convert provider search data into a searchable format, so that users can quickly and easily find provider data. The process moves the source data to a searchable object called Care Provider Searchable Field. When you enable Provider Search, Salesforce creates the Data Processing Engine definition and an Analytics Cloud Integration user

The Data Processing Engine fails if someone changes field level security on any existing provider search field or adds a custom field and doesn’t grant Read access to the system administrator and Analytics Cloud Integration user.

To troubleshoot issues with provider search, verify that required permissions are assigned.

1. Verify that the FHIR Data Model is enabled. The FHIR Data Model gives Read access to fields that aren’t accessible through the user interface. To verify the FHIR (Fast Healthcare Interoperability Resources) R4-aligned clinical data model for Health Cloud is enabled in your org, search for and then select **FHIR R4 Support Settings** under Health Cloud in Setup. If the **FHIR-Aligned Data Model** setting is not enabled for your org, enable it now.
2. Assign the Health Cloud Provider Search Fields Access permission set to the Analytics Cloud Integration user (User, Integration), the system administrator (User, System), and other users who customize the standard Provider Search Data Processing Engine (DPE) definition.
    
    The permission set gives users Read access to Provider Search objects and fields used in the Data Processing Engine definition. To understand which objects and fields are used, view the permission set.
    
    1. From Setup, in the Quick Find box, find and select **Permission Sets**.
    2. Click **Health Cloud Provider Search Fields Access**.
    3. Click **Object Settings**.
    4. Click an object name, and then view object permissions and field permissions.
3. If you create custom fields to run provider searches. verify that the Analytics Cloud Integration user and system administrator have Read access to custom fields used in provider search.
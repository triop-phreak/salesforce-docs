---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61c8a987ab03d8f457f3b8267b922c6149bb110bfcb3775e39c11a265b8cfd16
title: Ingest Hierarchical Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ingest_hierarchy_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ingest_hierarchy_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03b190d9eb469f01318c49d1e1d9b205249f8812e0d75d3f1281425065392892
description: Bring Salesforce CRM organizational hierarchies into Data 360. Data 360 supports only Role, Manager, and Territory hierarchies. After ingestion, reference these hierarchies in hierarchy-based record-level security (RLS) policies.
products:
  - Data 360
release: "264"
---
# Ingest Hierarchical Data

Bring Salesforce CRM organizational hierarchies into Data 360. Data 360 supports only Role, Manager, and Territory hierarchies. After ingestion, reference these hierarchies in hierarchy-based record-level security (RLS) policies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d105497e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105497e69 ">To access Data 360 Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105497e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you configure hierarchy ingestion, complete these tasks.

- Install the required version of the Salesforce Standard Data Model (SSOT) package in your org. Hierarchy ingestion fails if the required version isn’t installed.
- For a Role hierarchy, install SSOT version 1.83 or later, which includes the `ssot__UserRole__dlm` object.
- For a Manager hierarchy, install SSOT version 1.116 or later, which introduces the `ManagerId__c` field on the `ssot__User__dlm` object.
- For a Territory hierarchy, no SSOT version is required. Make sure you have the User, Territory2, UserTerritory2Association, and ObjectTerritory2Association objects.
- If you use multiple hierarchy types, install the latest SSOT version that satisfies all their requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Important: After you configure a hierarchy, you can’t edit or delete it. Plan your hierarchy structure before you save your configuration.

Data 360 syncs hierarchy data periodically. Changes in the source system take up to 15 minutes to appear in Data 360.

The hierarchy operator doesn’t appear as an option in Policy Builder until you complete the hierarchy setup.

To configure hierarchy ingestion:

1. Go to **Data Cloud Setup**.
2. From Quick Find, search for and select **Hierarchy Ingestion**.
3. On the Hierarchy Ingestion page, click **New Hierarchy Ingestion**.
4. From the Source Connection dropdown menu, select the connector for the Salesforce org that supplies the hierarchy data.
5. From the Hierarchy dropdown menu, select the hierarchy to ingest, such as **Role**.
6. From the Data Space dropdown menu, select the corresponding data space for this hierarchy, such as **AMER** or **EMEA**.
7. **Save** your configuration.
    
    Data 360 automatically creates the hierarchy data objects. Apply a separate security policy to each object, just as you do for other data lake objects (DLOs) and data model objects (DMOs). See [Create a Record-Level Policy in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_rls_policy.htm&release=264.0.0&type=5 "Define who can access specific records within an object based on user and data attributes.").

Hierarchy ingestion creates data streams, DLOs, DMOs, and mappings that ingest CRM hierarchy data into Data 360. Hierarchy policies then reference this data to enforce governance.

- For a Role hierarchy, Data 360 creates two data streams (`User` and `UserRole`) and two DLOs (`User` and `UserRole`). Data 360 maps the DLOs to the `User` and `UserRole` DMOs.
- For a Manager hierarchy, Data 360 creates one data stream (`User`) and one DLO (`User`). Data 360 maps the DLO to the `User` DMO.
- For a Territory hierarchy, Data 360 creates four data streams (`Territory2`, `ObjectTerritory2Association`, `UserTerritory2Association`, and `User`) and four DLOs (`User`, `Territory2`, `UserTerritory2Association`, and `ObjectTerritory2Association`). Data 360 maps the DLOs to the Object Territory and User Sales Territory DMOs.

After you ingest a hierarchy, create a policy that uses it.

- For general policy steps, see [Create a Record-Level Policy in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_create_rls_policy.htm&release=264.0.0&type=5 "Define who can access specific records within an object based on user and data attributes.").
- For a territory hierarchy, see [Configure Territory Hierarchy Policies](https://help.salesforce.com/s/articleView?id=data.c360_a_configure_territory_hierarchy_policy.htm&release=264.0.0&type=5 "Create and activate a policy that grants your users access to Data 360 records they own or that are assigned to their territory or a child territory.").
- To learn how the policy grants access, see [Access Grants with Territory Hierarchy](https://help.salesforce.com/s/articleView?id=data.c360_a_territory_hierarchy_access.htm&release=264.0.0&type=5 "If your users work in sales territories, a territory hierarchy policy gives them access to records they own and records assigned to their territory or any territory that belongs to it.").
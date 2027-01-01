---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab84dac1592f4a2bcbdef39fae18a1717da1d47a4be57e2395b33c4127a63c08
title: Create Records For Asset Registration Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_aeo_set_up_the_create_records_for_asset_registration_event_orchestration.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_set_up_the_create_records_for_asset_registration_event_orchestration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e118b383c7d48e5d6312917cf0fdad49d60ddc681e014ad252d31e6b8190a688
description: The Create Records for Asset Registration Event flow automates the post-registration lifecycle of an asset. This flow retrieves data from the AssetRegistrationCreateRecordDetails__stdctx context definition and its related mapping to identify the registered asset. It uses three subflows in sequence to create Entitlement, Asset Milestone, and Asset Warranty records associated with that asset. The flow then generates a formatted summary and sends an email to the designated recipient with the results.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Records For Asset Registration Event

The Create Records for Asset Registration Event flow automates the post-registration lifecycle of an asset. This flow retrieves data from the AssetRegistrationCreateRecordDetails\_\_stdctx context definition and its related mapping to identify the registered asset. It uses three subflows in sequence to create Entitlement, Asset Milestone, and Asset Warranty records associated with that asset. The flow then generates a formatted summary and sends an email to the designated recipient with the results.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d5700e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5700e66 ">To use the orchestration:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5700e66 ">
              <p>Design Actionable Event Orchestration Processes</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Manage
                Flow</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5700e66 ">To manage the Asset Warranty, Asset Milestone, and Entitlement records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5700e66 ">Read, Create access on Asset Warranty, Asset Milestone, and
              Entitlement.</td>

          </tr>
        </tbody>
      </table>

1. Clone and activate the flow template.
    1. From Setup, enter Flows in the Quick Find box, then select **Flows**.
    2. Click **Create Asset Entitlement Records** from the list view.
    3. Click **Save As New Flow**.
    4. Enter the label and API name.
    5. Click **Save**.
    6. Modify the elements and resources as required.
    7. Activate the flow.
    8. Repeat the steps for the Create Asset Milestone Records and the Create Asset Warranty Records flows.
        
        You can control the asset warranty records created for child records by passing in the hierarchy level from the root asset up till which the asset warranty needs to be created. You can add this to the context definition attribute “WarrantyHierarchyLevel\_\_std”, see step 3. in this task. If no value is passed, the default is 1.
2. Clone and activate the flow template.
    1. From Setup, enter Flows in the Quick Find box, then select **Flows**.
    2. Click **Create Records for Asset Registration** from the list view.
    3. Click **Save As New Flow**.
    4. Enter the label and API name.
    5. Click **Save**.
    6. Add the cloned and activated three subflows from step 1.
    7. Activate the flow.
3. Clone and activate the orchestration template.
    1. From the App Launcher, find and select **Actionable Event Orchestration**.
    2. Select the Create Records for Asset Registration record.
    3. Click **Clone**.
    4. For Execution Procedure Name, select the cloned and activated version of the Create Records for Asset Registration flow.
    5. For Event Type, select **Create Asset Registration Records**.
    6. For Context Definition name, make sure you select **AssetRegistrationCreateRecordDetails**.
        
        You can either use the context definition as is or use a new version of this definition.
    7. For Context Mapping name, make sure you select **AssetRgstrCreateRecordsMap**.
        
        You can either use the context mapping as is or use a new version of this mapping.
    8. Change other details as required.
    9. Save your changes.
    10. To activate the orchestration, select **Active**.
4. Refresh the decision table.
    1. From Setup, enter Decision in the Quick Find box, then select **Decision Tables**.
    2. Click **Filter and Match Actionable Event Orchestrations** from the list view.
    3. Click **Refresh**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-connected_assets-264-0-0-production-enus/cce7f858-3c95-414b-b30a-1a2b1cce011f/images/icon_note.png)

Note A Maximum of 100 asset warranties are created per event. The Create Asset Warranty Records subflow has a limit of 100 records for assets and product warranty terms. If an asset has more than a 100 child assets within the hierarchy level, only the first 100 assets are processed.

Flow Inputs and Outputs

  
| Variable | Direction | Description |
| --- | --- | --- |
| Context ID | Input | The ID of the context definition record associated with the incoming Asset Registration Event. |

Payload Field Reference

  
| Field | Required | Description |
| --- | --- | --- |
| Source System Identifier | Yes | The unique identifier for the external system sending the event. For connected assets, it’s the asset ID and for connected vehicles, it’s the vehicle identification number (VIN). |
| Type | Yes | The developer name of the actionable event type. It must match the event type associated with the Create Records for Asset Registration actionable event orchestration record. |
| Subtype | No | The developer name of the actionable event subtype. It must match the event subtype associated with the Create Records for Asset Registration actionable event orchestration record. |
| Event Data | Yes | The structured event data, provided as a JSON-encoded string. This serialized string contains the attributes required to hydrate the context definition instance, which is then passed to the execution procedure based on the configured input mapping. |

Event Data Field Reference

  
| Field | Required | Description |
| --- | --- | --- |
| Unique Identifier | Yes | The asset's record ID or serial number. |
| Entitlement Name | No | The name of the entitlement records to be created. |
| Warranty Start Date | No | The start date of the asset warranty records, required for creating warranties. |
| Warranty Hierarchy Level | No | The input controls the depth of the asset hierarchy for which warranties are created. If the input value is null, blank, or 1, warranties are created for the root asset only; if the input value is n, warranties are created for assets at hierarchy levels 1 through n. |
| Milestone Name | No | The name for the asset milestone record. |
| Milestone Date | No | The date of the milestone. |
| Milestone Stage | No | The stage of the milestone, such as Active. |
| Milestone Type | No | The type of the milestone, such as Order Received. |
| Milestone Usage Type | No | The usage type of the milestone, such as Automotive. |

Review the structural example for the payload template.

```
{
  "sourceSystemIdentifier": "<your-system-identifier>",
  "type": "Create_Asset_Registration_Records",
  "subtype": "<aeo-event-sub-type>",
  "eventData": "<stringified-JSON-of-the-structure-below>"
}
```

Review this structural example for the event data template.

```
{
  "Asset": [
    {
      "UniqueIdentifier": "<asset-salesforce-id-or-serial-number>",
      "EntitlementName": "<entitlement-name>",
      "WarrantyStartDate": "<YYYY-MM-DD>",
      "WarrantyHierarchyLevel__std": "<hierarchy-depth-number>",
      "MilestoneName": "<milestone-name>",
      "MilestoneDate": "<YYYY-MM-DD>",
      "MilestoneStage": "<stage-value>",
      "MilestoneType": "<type-value>",
      "MilestoneUsageType": "<usage-type-value>"
    }
  ]
}
```

Refer to the subflows below to understand how to create Entitlement, Asset Milestone, and Asset Warranty records for connected assets.

- **[Create Asset Entitlement Records Flow](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_set_up_the_create_asset_entitlement_subflow.htm&release=264.0.0&type=5)**  
    The Create Asset Entitlement Records flow creates Entitlement records for a given asset for an Asset Registration Event. It attempts to create two entitlement records for each event, one of the type Web Support and one of the type Phone Support, both using the same Entitlement Name passed in from the Create Records for Asset Registration flow.
- **[Create Asset Milestone Records Flow](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_set_up_the_create_asset_milestone_subflow.htm&release=264.0.0&type=5)**  
    The Create Asset Milestone Records flow creates an Asset Milestone record for a given asset in an Asset Registration Event. Before creating, it checks whether a milestone with the same name, date, type, stage, and usage type already exists for the asset. If a duplicate record exists, no new record is created and the failure is recorded.
- **[Create Asset Warranty Records Flow](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_set_up_the_create_asset_warranty_subflow.htm&release=264.0.0&type=5)**  
    The Create Asset Warranty Records flow creates Asset Warranty records for a given asset, and optionally its child assets, for an Asset Registration Event. It goes through the asset hierarchy up to a configurable depth and finds the applicable Product Warranty Terms, checks for existing warranties to avoid duplicates, and creates the new records in bulk in a single operation.
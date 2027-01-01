---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b3c5b6164e48957f4fa3b101c63b8b0ee28853d3303b9bd2e4aab3f9120c5c61
title: Example Omniscript to Update Service Catalog Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_example_omniscript_update_service_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_example_omniscript_update_service_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aab2721a6c85b7952c9252157e9fc650d1ede973d6f60127fd1a6a31a054a417
description: Configure an existing service catalog request intake Omniscript to retrieve an existing request, prefill its attribute values, control which attributes a user can edit, submit the changes, and display the result.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Example Omniscript to Update Service Catalog Requests

Configure an existing service catalog request intake Omniscript to retrieve an existing request, prefill its attribute values, control which attributes a user can edit, submit the changes, and display the result.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

This example assumes that the Omniscript already supports creating requests, including product selection, dynamic attribute sections, a create-submit action, and a Confirmation step. The update elements extend the existing Omniscript without changing its Create behavior.

The `isUpdateMode` value controls which path runs:

- When `isUpdateMode` is `false`, the Omniscript creates a request.
- When `isUpdateMode` is `true`, the Omniscript retrieves and prefills an existing request, applies update controls, and submits the changes.

![Omniscript Designer with the elements for the create and update paths](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/unified_catalog/images/266_UC_Omniscript_Designer_1.png)

 
| Omniscript Stage | Configuration |
| --- | --- |
| Capture update parameters | Use Set Values elements to capture the record ID, role flags, and current status passed by the host. |
| Set update mode | Set `isUpdateMode` to `true` when the Omniscript receives a record ID. |
| Retrieve the existing request | Use an Integration Procedure Action element to retrieve the current custom attribute values for the record. |
| Prefill the request form | Copy the retrieved attribute values to the corresponding screen components. |
| Control attribute editability | Apply Conditional Views that use the update mode, user role, and request status to determine whether each attribute is editable. |
| Submit the update | Use a separate Integration Procedure Action element for the update path. Configure the create and update Submit actions so that only one runs. |
| Display the result | Publish the update status and display message in a Pub/Sub toast. Display the existing Confirmation step only on the create path. |

## Capture the Update Parameters

When a user selects **Update Request** on a supported record page, the host passes these runtime values to the Omniscript as merge-field tokens.

 
| Token | Description |
| --- | --- |
| `%processTypeId%` | ID of the Case, Incident, or Service Request record associated with the service process. |
| `%isReporter%` | Indicates whether the current user is the requester. |
| `%isAssignee%` | Indicates whether the current user is the request fulfiller. |
| `%currentStatus%` | Current status of the record. |

Add four Set Values elements near the beginning of the Omniscript, before the Integration Procedure Action that retrieves the existing request. Configure them in this order.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2451e276">Element</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2451e279">Element Value Map</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2451e282">Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e276 ">Set Record ID</td>

            <td data-label="Element Value Map" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e279 "><code>recordId = STRING(%processTypeId%)</code></td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e282 ">Stores the record ID in <code>recordId</code>.</td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e276 ">Set Update Mode</td>

            <td data-label="Element Value Map" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e279 "><code>isUpdateMode = IF(STRING(%recordId%) != "", true,
                false)</code></td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e282 ">Sets <code>isUpdateMode</code> to <code>true</code> when the Omniscript
              receives a record ID.</td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e276 ">Set Role Flags</td>

            <td data-label="Element Value Map" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e279 ">
              <p><code>isReporter = BOOLEAN(%isReporter%)</code></p>
              <p style="margin-bottom:0;"><code>isAssignee =
                    BOOLEAN(%isAssignee%)</code></p>
            </td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e282 ">Stores the user's relationship to the request.</td>

          </tr>
          <tr class="">
            <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e276 ">Set Current Status</td>

            <td data-label="Element Value Map" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e279 "><code>currentStatusLower = CASE(%currentStatus%, LOWER)</code></td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d2451e282 ">Converts the current status to lowercase for use in editability
              conditions.</td>

          </tr>
        </tbody>
      </table>

These values drive the conditional behavior for the rest of the update path. Configure each update-specific element to run only when `isUpdateMode` is `true`.

## Retrieve the Existing Request

Add an Integration Procedure Action element named `GetServiceRequestIPAction`. The action retrieves the current custom attribute values for the record identified by `recordId`.

 
| Property | Value |
| --- | --- |
| Element Type | Integration Procedure Action |
| Integration Procedure | `serviceautomation_getservicerequest` |
| Extra Payload | Set `extraPayload.anchorRecordId` to `%recordId%`. |
| Response JSON Node | `ExistingData` |
| Conditional View | Select **Show Element if True**, and set the condition to `isUpdateMode = true`. |

The response is stored under `ExistingData` in the Omniscript data JSON. Existing attribute values use this path:

`ExistingData:Remote:ApiResponse:CustomAttributes`

Each value under `CustomAttributes` is keyed by its attribute API name. In this example, the response includes attributes such as `SuppliedName`, `Description`, `Status`, `ListOfString`, and `LOMParent`.

If the service process defines context attributes, the response also includes them under `ExistingData:Remote:ApiResponse:Context`, as a sibling of `CustomAttributes`. Unlike custom attributes, context attributes are nested by the context definition's node names. To prefill them, see [Prefill Context Attributes](#uc_example_omniscript_update_service_requests__prefill_context_attributes).

## Prefill the Request Form

Add a Set Values element named `UpdatePrefillSetValues` after `GetServiceRequestIPAction`. Configure it to copy each retrieved value to its corresponding screen component.

 
| Property | Value |
| --- | --- |
| Element Type | Set Values |
| Conditional View | Show the element when `isUpdateMode = true`. |
| Element Value Map | Add one mapping for each attribute that the form must prefill. |

Use the same mapping pattern for each attribute.

 
| Screen Component | Existing Value |
| --- | --- |
| `Description` | `%ExistingData:Remote:ApiResponse:CustomAttributes:Description%` |
| `Status` | `%ExistingData:Remote:ApiResponse:CustomAttributes:Status%` |
| `ListOfString` | `%ExistingData:Remote:ApiResponse:CustomAttributes:ListOfString%` |

The left side of each mapping is the screen component's element name. The right side is the merge field for the matching attribute under `CustomAttributes`.

## Prefill Context Attributes

If the service process uses context attributes, `GetServiceRequestIPAction` returns them in the same response, under `ExistingData:Remote:ApiResponse:Context`, alongside `CustomAttributes`. Prefill them in the same `UpdatePrefillSetValues` element. You don't need an additional element.

Unlike custom attributes, which are a flat map keyed by API name, context attributes are nested by the context definition's node names. Each node has scalar attributes, and related records appear as child-node collections. For example, a context definition with an Account node returns the account's `Name` value, along with a `Contacts` child collection in which each contact has `LastName` and `Name` values.

The response includes the following `Context` node. Node and field names come from your context definition.

```
"Context": {
    "Account": {
        "_nameFieldValue": "AccName",
        "Id": "001xx000003GaKhAAK",
        "Contacts": [
            {
                "_nameFieldValue": "ConName",
                "AccountId": "001xx000003GaKhAAK",
                "LastName": "ConName",
                "Id": "003xx000004WhMmAAK",
                "_objectType": "Contact",
                "Name": "ConName"
            }
        ],
        "_objectType": "Account",
        "Name": "AccName"
    }
}
```

`Account` is a top-level node with the scalar attribute `Name`. `Contacts` is a child-node collection in which each element is a related contact. The following merge fields map to this structure.

 
| Screen Component | Existing Value |
| --- | --- |
| `Account_Name` | `%ExistingData:Remote:ApiResponse:Context:Account:Name%` |
| `Contact_LastName` | `%ExistingData:Remote:ApiResponse:Context:Account:Contacts|1:LastName%` |

The first row prefills a scalar attribute on a top-level node. The second row prefills one element of a child-node collection. Omniscript doesn't include a loop element, so use the 1-based pipe index to pull a single element's field into a screen component: `Contacts|1` is the first element, `Contacts|2` is the second element, and so on. Use this index for a known position, such as the primary contact.

Apply the same read-only Conditional Views described in [Control Attribute Editability](#uc_example_omniscript_update_service_requests__control_attribute_editability) to context screen components so that editability matches the service process configuration.

## Control Attribute Editability

For each attribute with role- or status-based update settings, add a Conditional View of type **Disable Read Only if True**.

 
| Conditional View Setting | Value |
| --- | --- |
| Condition Type | **Disable Read Only if True** |
| Condition | `isUpdateMode <> true OR ((isReporter = true OR isAssignee = true) AND (currentStatusLower = new))` |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)

Note

In this condition, `new` is an example status value. Replace it with the lowercase value of a status in which the attribute is editable, as configured in the service process. To allow editing in multiple statuses, add each status to the condition.

On the create path, the attribute remains editable because the update rule doesn't apply. On the update path, the attribute is editable only when the user has an allowed role and the request has an allowed status. When the condition evaluates to `false`, the prefilled value is visible but read-only.

Configure the condition to mirror the attribute update settings in the service process. Keeping the Omniscript condition consistent with the service process settings prevents the Omniscript's update controls from conflicting with service process validation.

![Conditional View that controls whether a service request attribute is read-only](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/unified_catalog/images/264_uc_Condition.png)

## Submit the Update

Add an Integration Procedure Action element named `UpdateSubmitIPAction` alongside the existing create Submit action.

 
| Property | Value |
| --- | --- |
| Element Type | Integration Procedure Action |
| Integration Procedure | `serviceautomation_updatesubmitter` |
| Extra Payload | Set `extraPayload.anchorRecordId` to `%recordId%`. |
| Conditional View | Select **Show Element if True**, and set the condition to `isUpdateMode = true`. |

Configure the existing create Submit action to run only when `isUpdateMode` is `false`. This configuration makes sure that only one Submit action runs:

- The create Submit action runs when `isUpdateMode` is `false`.
- `UpdateSubmitIPAction` runs when `isUpdateMode` is `true`.

## Display the Update Result

Configure the Messaging Framework settings for `UpdateSubmitIPAction` to publish the result in a Pub/Sub toast. Select **Pub/Sub**, and add these message key-value pairs.

 
| Key | Value |
| --- | --- |
| `status` | `%Remote:ApiResponse:Status%` |
| `displayMessage` | `%Remote:ApiResponse:DisplayMessage%` |

The update path doesn't require a Navigate action. The Pub/Sub toast displays the outcome to the user.

The existing Confirmation step applies only to the create path. Configure its Conditional View to **Show Element if True** when `isUpdateMode = false`. On the update path, the toast replaces the full Confirmation step.

![Messaging Framework with Pub/Sub values for the update status and display message](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/unified_catalog/images/264_uc_Pub_Sub_values.png)

## Review the Omniscript Element Order

Place the update elements in this order relative to the existing create elements.

  
| Order | Element | Configuration |
| --- | --- | --- |
| Existing | Product selection and Set Product ID | Existing create configuration. |
| 1 | Set Record ID | Store `%processTypeId%` in `recordId`. |
| 2 | Set Update Mode | Set `isUpdateMode` based on whether `recordId` contains a value. |
| 3 | Set Role Flags | Store `%isReporter%` and `%isAssignee%`. |
| 4 | Set Current Status | Store the lowercase value of `%currentStatus%` in `currentStatusLower`. |
| 5 | `GetServiceRequestIPAction` | Retrieve existing values when `isUpdateMode = true`. |
| 6 | `UpdatePrefillSetValues` | Prefill screen components when `isUpdateMode = true`. |
| Existing | Field sections | Add read-only Conditional Views to update-controlled attributes. |
| Existing | Create Submit action | Run when `isUpdateMode = false`. |
| 7 | `UpdateSubmitIPAction` | Run when `isUpdateMode = true`. |
| Existing | Confirmation | Display when `isUpdateMode = false`. |
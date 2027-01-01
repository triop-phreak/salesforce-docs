---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a10b3f752bf116e86035c21368e4010cf926981091ee8903a3ad5ec5ca19b183
title: "Flow Action: Get Record Details"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/engagement_flowaction_get_record_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.engagement_flowaction_get_record_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfb3413387d23f958f087c87d2edbb05f187f69f0a2c2ffd2bc00a3e2206f213
description: Use the Get Record Details invocable action to get the details of specified records, including the name of the parent record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Flow Action: Get Record Details

Use the Get Record Details invocable action to get the details of specified records, including the name of the parent record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the Industry Service Excellence add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1850e64">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1850e64 ">To use the Get Record Details invocable action:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1850e64 ">Get Record Details user permission </td>

        </tr>
      </tbody>
    </table>

  
| Input Value | Description | Data Type |
| --- | --- | --- |
| Object Name | The API name of the object to get the field API names and values for. | String |
| Record IDs | A collection of record IDs to get the field API names and values for. | String |
| Field Names | Optional. A collection of field names to get the field API names and values for. | String |
| Lookup Field Names | Optional. A collection of lookup field names to get the field API names and values for. | String |

  
| Output Value | Description | Data Type |
| --- | --- | --- |
| Object Details Representation | An Apex DataRetrieval\_\_ObjectDetailsRepresentation record that contains the returned record details. The details are stored as fieldName-fieldValue pairs corresponding to the record IDs in recordIdsList. | Apex-defined |

- **[Limitations of Get Record Details Invocable Action](https://help.salesforce.com/s/articleView?id=ind.engagement_get_record_details_invocable_action_limits.htm&release=264.0.0&type=5)**  
    Limitations are boundaries beyond which features are unavailable, performance is throttled, or usage billing charges are applied. Work with your account executive to find a solution that meets your goals.
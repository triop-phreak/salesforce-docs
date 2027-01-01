---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec3949489ea19d95a11608f30a0ae7c91a080c0e4aad6db7365f3e22788f00be
title: Get to Know the Omnistudio Components Related to Documentation Templates and Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_dtr_omnistudio_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_omnistudio_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28da86c6c99175b53f7ddddeca4f4fc131330f1e7a9d2a8891be716b6bb7e437
description: When you receive a documentation templates and rules (DTR) request, Health Cloud uses pre-built Omnistudio components to process the request, retrieve the required questionnaires, and send a response.
products:
  - Health
release: "264"
---
# Get to Know the Omnistudio Components Related to Documentation Templates and Rules

When you receive a documentation templates and rules (DTR) request, Health Cloud uses pre-built Omnistudio components to process the request, retrieve the required questionnaires, and send a response.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Use the table below to understand the flow of the pre-built integration procedures and data mappers used in handling a DTR request.

  
| omnistudio component type | name | usage |
| --- | --- | --- |
| HlsDTRRetrieveQuestionnaire | Integration Procedure | Gets questionnaire IDs for a requested service based on its details such as the coverage information, order, and context ID. |
| DTRCaptureMetricsCaptureMetrics | Integration Procedure | Captures service information request details such as an issue encountered while processing the request or the assertion ID. |
| HlsDTRRetrieveMemberPlanAndCodeSetIds | Integration Procedure | Gets the plan type and code set ID, which are then sent as inputs to a decision table using an expression set. |
| HlsDTRExtractOmniProcessIdsForPlanTypeAndCodeSet | Integration Procedure | Gets Omni Process IDs from a decision table using an expression set, based on the plan type and code set ID. |
| HlsDTRRetrieveOmniProcessList | Integration Procedure | Gets Omni Process IDs without a decision table. |
| DataMapperTransformCPTIdAndPlan | Data Mapper | Transforms the CPT ID and Plan Type. |
| GetCodeSetCPT | Data Mapper | Gets the code set for a given system and code. |
| GetCodeSetCPTInfo | Data Mapper | Gets the code set details for a given system and code. |
| HlsDtrCodeSetBundles | Data Mapper | Gets the CPT from one to four code sets. |
| UMMemberPlans | Data Mapper | Gets member plans and benefit items. |
| UMMemberPlansInfo | Data Mapper | Gets details about member plans and benefit items. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The predefined Omnistudio components represent a default implementation and are ready to use. However, we recommend you clone and customize these components per your organization's requirements. Cloning ensures that you don’t face any process disruptions when predefined components are updated during automatic upgrades.
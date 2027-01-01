---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cf9238183c8caea58fe560d3f15ea2da8c2946998d0f9c8a6c0f8e9d4c8a3d0
title: Understand Which FHIR Objects Need Custom Report Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_understand_which_fhir_objects_need_custom_rt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_understand_which_fhir_objects_need_custom_rt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4458cea50492d9f8f5cf9838ff259d20ae681f83b764ccc1ced35d2096a3c2a7
description: To report on Health Cloud data stored in some FHIR objects, create custom report types.
products:
  - Health
release: "264"
---
# Understand Which FHIR Objects Need Custom Report Types

To report on Health Cloud data stored in some FHIR objects, create custom report types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

The following FHIR objects require custom Report Types:

- Allergy Intolerance
- Clinical Encounter
- Medication Statement
- Health Condition
- Diagnostic Summary
- Patient Immunization
- Patient Medical Procedure
- Care Observation
- Code Set Bundle

#### See Also

- [Create a Custom Report Type](https://help.salesforce.com/s/articleView?id=xcloud.reports_defining_report_types.htm&type=5&language=en_US)
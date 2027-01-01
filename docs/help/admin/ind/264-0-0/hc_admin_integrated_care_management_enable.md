---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c163e8cd4743a6dc06edda9315914dd3f39f250daa8df33176382ad490f6e14
title: Enable Integrated Care Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_integrated_care_management_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_integrated_care_management_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a446a10e7e9b4a92c4d52d08ca45c1d7953036f491185780e365e73e076933b
description: Before your users can start using Integrated Care Management, you must enable the feature and some other settings first.
products:
  - Health
release: "264"
---
# Enable Integrated Care Management

Before your users can start using Integrated Care Management, you must enable the feature and some other settings first.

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
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192442e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192442e69 ">To use Health Cloud:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192442e69 ">Health Cloud Foundation permission set</td>

          </tr>
        </tbody>
      </table>

To enable Integrated Care Management, you must first enable the FHIR R4-aligned Clinical Data Model and disable Omnistudio managed package runtime in your org. In Setup:

- Go to the FHIR R4 Support Settings page to verify if the FHIR R4-aligned Data Model setting is turned on already.
- Go to the Omnistudio Settings page to verify if Omnistudio managed package runtime is already disabled.

1. From Setup, enter Integrated Care Management Settings in the Quick Find box, and then select **Integrated Care Management Settings**.
2. Turn on the **Enhanced Care Plans** setting.
3. If you want Goal Assignment records to be automatically shared with its parent records, like Care Plan, turn on the **Automatic Sharing for Goal Assignment Records** setting.
4. If you want Care Task records to be automatically shared with their parent Task records, turn on the **Automatic Sharing for Care Task Records** setting.
5. If you want to enable care gaps so that your users can identify gaps in patient care, turn on the **Care Gaps** setting.
6. If you want to access MCG assessments and care guidelines, turn on the **MCG Care Guidelines** setting.

#### See Also

- [_Health Cloud Developer Guide:_ Clinical Data Model](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/discovery_framework_standard_objects.htm)
- [Omnistudio for Health Cloud](https://help.salesforce.com/s/articleView?id=ind.hc_omnistudio.htm&release=264.0.0&type=5 "Use Omnistudio to create guided interactions and other rich user experiences without code. You can even create applications and workflows using data from Health Cloud and from external sources.")
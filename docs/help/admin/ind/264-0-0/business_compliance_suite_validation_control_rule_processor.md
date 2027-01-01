---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 320c879cc14782b8e258c0ea66b2cd41398f1ed9d07efe671d8b7de62fb1ec81
title: Add a Rule Processor to the Compliance Control
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_validation_control_rule_processor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_validation_control_rule_processor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26492f006c2461841c2fbbd529d40e28aef6f20c7f2b5f3ab0e2c6d90545583b
description: To determine whether a compliance control is compliant, update the rule processor field with the related rule processor. For example, a Business Rules Engine Expression Set or Apex class.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Add a Rule Processor to the Compliance Control

To determine whether a compliance control is compliant, update the rule processor field with the related rule processor. For example, a Business Rules Engine Expression Set or Apex class.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d2255e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2255e69 ">To configure Process Compliance Navigator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2255e69 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Process Compliance Navigator**.
2. From the navigation bar, select **Compliance Controls**.
3. Click the control that you created, and then click the **Related** tab.
4. In the Compliance Control Version section, click the version name.
5. Click the action menu, and then select **Edit**.
6. In Rule Processor, select the Expression Set, Generative AI Prompt Template, or Apex Class.
7. If you're reporting on the feature that's implementing the control, select an implementer type.
8. In Implementation Context, add the compliance control configuration details.
9. Select the **Configured** status.
10. Save your changes.

The Compliance Officer must review the control implementation by the IT admin and update the status to Active.
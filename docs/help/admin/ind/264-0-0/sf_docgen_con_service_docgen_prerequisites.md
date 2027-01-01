---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 361d8c59e86d4a17b7a619efdfd9f961b5fc37e36c10303bbbdf87e61d2c7f0d
title: Enable Context Service and Provide Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_con_service_docgen_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_docgen_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11b4dfee214c73714368bac2c353af8d1a76fba6443072bb2b3ac1205c91a802
description: To use Context Service for document generation, first enable the Context Service feature in your org and ensure users have the required permissions.
products:
  - Salesforce Document Generation
release: "264"
---
# Enable Context Service and Provide Permissions

To use Context Service for document generation, first enable the Context Service feature in your org and ensure users have the required permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4860e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4860e73 ">To enable Context Definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4860e73 ">DocGen Designer</td>

          </tr>
        </tbody>
      </table>

1. Context Service isn't enabled by default. To turn on the setting:
    1. From Setup, in the Quick Find box, enter Context Service Settings, and then select it.
    2. Turn on **Context Definitions**.
2. Verify user permissions.
    1. Confirm that users with a DocGen Designer license automatically have Context Service Admin permissions.
    2. Confirm that users with a DocGen User license automatically have Context Service Runtime permissions.
        
        No manual permission assignment is required when the correct license is in place.

[Create a Context Definition for Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_create_condefinition.htm&type=5&language=en_US).

#### See Also

- [Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US)
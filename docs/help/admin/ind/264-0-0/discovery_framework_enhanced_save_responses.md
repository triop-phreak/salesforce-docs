---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf064a6786c47fc6a91b069b30d0b1088108b4b8367326a2b24d043408fba518
title: Enable Enhanced Save Responses for Accurate Assessment Traceability
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/discovery_framework_enhanced_save_responses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.discovery_framework_enhanced_save_responses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4ef05defbcbcacdc9e2dc262eed02935b99e23edc3adb072ef0ecce4ac7eb06
description: Improve the accuracy and traceability of your assessment responses by linking them to the specific version of the Assessment Question used in the Omniscript. Each response is preserved within its original context, providing a more precise and reliable record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Enable Enhanced Save Responses for Accurate Assessment Traceability

Improve the accuracy and traceability of your assessment responses by linking them to the specific version of the Assessment Question used in the Omniscript. Each response is preserved within its original context, providing a more precise and reliable record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6183e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6183e62 ">To enable enhanced save responses for Discovery Framework:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6183e62 "><a href="https://help.salesforce.com/s/articleView?id=ind.discovery_framework_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Discovery Framework and Assessments. Then learn about how your product handles permissions and how to assign them.">View
                permissions information</a>.</td>

          </tr>
        </tbody>
      </table>

Before you begin:

- Grant standard, guest, and portal users permission to access the OmniProcessAsmtQuestionVer object to save responses to the associated question version.
- Review the [Discovery Framework Considerations](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_considerations_for_creating_questions.htm&language=en_US) before turning on enhanced save responses.

By maintaining version context, you can better track and analyze customer interactions, leading to more informed decision-making and improved customer service.

1. From Setup, in the Quick Find box, enter Discovery Framework, and then select **General Settings**.
2. Turn on **Enhanced Save Responses**.
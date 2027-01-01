---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49a58632974f0d3aa1b2d5471edd50337a5ba1986d91ca8d3f46f644bf349c2c
title: Extending the Sample Request Conversion Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sm_extending_sample_request_conversion_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sm_extending_sample_request_conversion_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a198c20a74a07ec7d1ad01b1d3bd988134132ea9750e3a454abcb611be769a8
description: While the SampleRequestConversion context definition provides a standard mapping for essential fields such as Address, Account, and Price Book, your business process may require additional data to be carried over to the order—such as custom "Handling Instructions" or "Special Discount Codes."
products:
  - Manufacturing
release: "264"
---
# Extending the Sample Request Conversion Definition

While the SampleRequestConversion context definition provides a standard mapping for essential fields such as Address, Account, and Price Book, your business process may require additional data to be carried over to the order—such as custom "Handling Instructions" or "Special Discount Codes."

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19193e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19193e69 ">To extend context definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19193e69 ">Context Service Admin permission set</td>

          </tr>
        </tbody>
      </table>

To include custom fields in the conversion process, you must extend the predefined definition:

1. Extend the definition:
    1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
    2. On the Standard Definitions tab, from the action menu, select **SampleRequestConversion**, click the dropdown button, and then select **Extend**.
2. Update the extended definition.
    1. From Setup, in the Quick Find box, enter Context Service, and then select **Context Definitions**.
    2. To edit a context definition, from the action menu, select the definition (SampleRequestConversion) that you want to edit, click the dropdown button, and then select **Edit**.
    3. On the Context Definition Details page, click the definition (SampleRequestConversion) , and then select **Edit**.
    4. Make your edits.
    5. Save your changes.
3. Activate: You must Activate your new version. The system automatically prioritizes the active, custom context definition over the standard version during the conversion process.
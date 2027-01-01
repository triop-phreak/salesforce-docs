---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a4ef383b5c37b9996a9b225d6dce879776a2317ec5688b354a9fe8a7d85f676f
title: Define Sharing Settings for Medical Inquiries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_define_sharing_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_define_sharing_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29b8b0cd5fb8cb9a473192a06c2b615d0a0d83e9a86aff688babb49ed5b5f9d0
description: Promote effective management of medical inquiries by configuring sharing settings for the Inquiry Question object. This configuration makes sure that the inquiry question and its associated parent case have the same sharing settings.
products:
  - Life Sciences
release: "264"
---
# Define Sharing Settings for Medical Inquiries

Promote effective management of medical inquiries by configuring sharing settings for the Inquiry Question object. This configuration makes sure that the inquiry question and its associated parent case have the same sharing settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d99425e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d99425e66 ">To create sharing settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d99425e66 ">
              <p>Life Sciences Commercial Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Manage Sharing </p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter and select **Sharing Settings**.
2. In the Organization-Wide Defaults section, click **Edit**.
3. For the Inquiry Question object, set the default internal and external access to **Controlled by Parent**.
4. Save your changes.

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)
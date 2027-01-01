---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91f60fd8dc4699cfa109e4cebb61b5f180659cabd92f4760aa832f3994daba48
title: Define Statuses for Medical Inquiries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_inquiries_define_case_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_define_case_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18fb678e1f26eb9b64568f5eba562ea3e8c7ae2d567975886620ddf3392afb48
description: ​​Medical inquiries move through a series of steps from creation to closure. To get a clear understanding of the progress and assignment of requests, it’s critical to track the real-time status of inquiries. Configure the Case object with appropriate status values to ensure the workflow path, path conditions, and trigger handlers function correctly and your sales representatives and medical science liaisons use the workflow efficiently.
products:
  - Life Sciences
release: "264"
---
# Define Statuses for Medical Inquiries

​​Medical inquiries move through a series of steps from creation to closure. To get a clear understanding of the progress and assignment of requests, it’s critical to track the real-time status of inquiries. Configure the Case object with appropriate status values to ensure the workflow path, path conditions, and trigger handlers function correctly and your sales representatives and medical science liaisons use the workflow efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d174370e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174370e64 ">To add case status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174370e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Case status drives the stage path and the underlying routing of inquiries, and therefore, it's recommended to use the exact status values. Avoid non-standard status values as they disrupt established path conditions and workflow logic. For more information on each case status, see [Medical Inquiry Process Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_process_flow.htm&type=5&language=en_US).

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important The Status field in the Inquiry object is derived from the Status field in the Case object. You can't edit it from the Inquiry object. Add or remove a status from the Case object first, and then add or remove the status from the support process related to the medical inquiry record type.

1. From Setup, open the Object Manager, and go to the Case object.
2. Under Fields & Relationships, click **Status**.
3. In the Case Status Picklist Values section, click **New**.
4. Enter these exact inquiry status values, each on its own line:
    - Draft
    - Signed
    - Submitted
    - Assigned
    - Responded
5. Save your changes.
6. Back on the Case Status Picklist Values section, edit these picklist values.
    - Set **Draft** as the default status.
    - Set **Responded** as the closed status.
7. Save your changes.

#### See Also

- [_Salesforce Help_: Create and Submit a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_create_inquiry.htm&type=5&language=en_US)
- [_Salesforce Help_: Review and Respond to a Medical Inquiry](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_respond_inquiry.htm&type=5&language=en_US)
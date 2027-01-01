---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 822775b24a6f4facc5042d379a9dda2eb70a888f98d5cb7f4fe43d837c47730b
title: Add Documentation and Submit an Authorization Request
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/utilization_management_provider_submit_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.utilization_management_provider_submit_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bac0611ee80e86b72d791e21083ac6a66cceae86f9548f6e7343e58028712699
description: Add clinical documentation to support the authorization request. Before submitting the authorization request, review the details to ensure everything is correct.
products:
  - Health
release: "264"
---
# Add Documentation and Submit an Authorization Request

Add clinical documentation to support the authorization request. Before submitting the authorization request, review the details to ensure everything is correct.

### Required Editions

Before you perform this task, select a service request for the authorization request.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d117618e59">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d117618e59 ">To add documentation and submit a request:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d117618e59 ">
              <p>Utilization Management Provider User permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">OmniStudio User
                permission set</p>
            </td>
          </tr>
        </tbody>
      </table>

1. Enter the document name and upload the clinical documentation. Add up to six documents with a total maximum size of 80 KB.
2. Select the request type, priority, and member plan.
3. Click **Show Details**.
4. Review the requesting provider’s name and address, clinical encounter details of the patient, and member plan information.
5. Submit the authorization request.
    
    Salesforce sends your authorization request to the payer and creates a case to help you track the status of the request.
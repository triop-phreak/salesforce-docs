---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af9cfb0879a3b24746bc97227b09ec99812e301bae3a365ad9914fd813f7ec22
title: Set Up Page Layouts for Multi-Step Scheduling in Intelligent Appointment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_multi_step_verify_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_multi_step_verify_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 507486978e8df39be112befd6887db3b48feee903ece9b9755d12a5dc964c4f7
description: Make sure the Work Procedure, Work Procedure Step, and Service Appointment Group page layouts include the fields and related list required by Intelligent Appointment Management.
products:
  - Health
release: "264"
---
# Set Up Page Layouts for Multi-Step Scheduling in Intelligent Appointment Management

Make sure the Work Procedure, Work Procedure Step, and Service Appointment Group page layouts include the fields and related list required by Intelligent Appointment Management.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d66842e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d66842e69 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d66842e69 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, select **Object Manager**.
2. Find and select each object, click **Page Layouts**, and then click the page layout.
    
    Verify that each page layout includes the required fields and related list. If it doesn't, add them to the page layout.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th class="slds-cell-wrap" scope="col" id="d66842e117">Object</th>
              <th class="slds-cell-wrap" scope="col" id="d66842e120">Required Fields</th>
              <th class="slds-cell-wrap" scope="col" id="d66842e123">Related List</th>
            </tr></thead>
            <tbody><tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d66842e117">Work Procedure</td>
              <td class="slds-cell-wrap" data-label="Required Fields" headers="d66842e120">
                <p>Active</p>
                <p>Lead Time Unit Type</p>
              </td>
              <td class="slds-cell-wrap" data-label="Related List" headers="d66842e123">-</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d66842e117">Work Procedure Step</td>
              <td class="slds-cell-wrap" data-label="Required Fields" headers="d66842e120">
                <p>Lead Time Unit Type</p>
                <p>Sequence Number</p>
              </td>
              <td class="slds-cell-wrap" data-label="Related List" headers="d66842e123">-</td>
            </tr>
            <tr class="">
              <td class="slds-cell-wrap" data-label="Object" headers="d66842e117">Service Appointment Group </td>
              <td class="slds-cell-wrap" data-label="Required Fields" headers="d66842e120">
                <p>Work Procedure</p>
                <p>Status Code</p>
              </td>
              <td class="slds-cell-wrap" data-label="Related List" headers="d66842e123">Service Appointments</td>
            </tr>
          </tbody></table>
    
    In a work procedure, the Lead Time Unit Type is the default unit of measure used to calculate the lead time for each work procedure step. You can override this value by specifying the Lead Time Unit Type in a work procedure step.
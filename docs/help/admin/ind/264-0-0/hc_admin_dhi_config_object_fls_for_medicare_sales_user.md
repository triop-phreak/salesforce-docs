---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20f779ef903c278b2b0b639a29c0371424dd680452bcabda765c53f1b77d8fef
title: Configure the Field-Level Security Permissions for Medicare Sales Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_config_object_fls_for_medicare_sales_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_config_object_fls_for_medicare_sales_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e93bc68a10d53881aace2199d6b4176958961fc12dd13cfa646eb3bf69453bd4
description: Grant Visible access on the fields that the Medicare Sales Partner User profile uses to enroll a beneficiary.
products:
  - Health
release: "264"
---
# Configure the Field-Level Security Permissions for Medicare Sales Users

Grant Visible access on the fields that the Medicare Sales Partner User profile uses to enroll a beneficiary.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud
              </p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d92366e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e65 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e65 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Before you set field-level security, complete these tasks.

- [Create Partner User Profiles](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_create_a_partner_profile.htm&release=264.0.0&type=5 "Create the DHI Partner User and Medicare Sales Partner User profiles, and grant the system permissions that those partner users need.")
- [Enable a Broker Account and Create a Partner User](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_enable_partner_user.htm&release=264.0.0&type=5 "To allow a broker to sign in through the partner site, first enable the broker account as a partner account and then create a partner user from the associated contact.")
- [Assign Permission Sets to Partner Users](https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_assign_permission_sets_users.htm&release=264.0.0&type=5 "Assign the appropriate permission sets to Digital Health insurance and Medicare Sales reps so that they can access the features required for their respective sales processes.")

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92366e126">Object Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d92366e129">Field Name</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Quote</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>Quote Account</p>
              <p>GroupCensusId</p>
              <p>Calculation Status</p>
              <p>Validation Result</p>
              <p>Grand Total</p>
              <p>Start Date</p>
              <p>End Date</p>
              <p>Standard Amount</p>
              <p>Standard Fee Amount</p>
              <p style="margin-bottom:0;">Standard Tax Amount</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Quote Line Item</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>Start Date</p>
              <p>Billing Frequency</p>
              <p>Subscription Term</p>
              <p>Period Boundary</p>
              <p>Custom Product Name</p>
              <p>Validation Result</p>
              <p>Product Instance Identifier</p>
              <p>Net Unit Price</p>
              <p>Net Total Price</p>
              <p style="margin-bottom:0;">Total Price</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Group Census</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">All fields</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Group Census Member</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">All fields</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Contract Group Plan</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Contract Group Parent Plan</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Opportunity</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Source</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Product Attribute Definition</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>ReferenceFieldApiName</p>
              <p>DefaultValue</p>
              <p>OverriddenProductAttributeDefinitionId</p>
              <p>ReferenceObject</p>
              <p>Status</p>
              <p>IsHidden</p>
              <p>DisplayType</p>
              <p>ValueDecoder</p>
              <p style="margin-bottom:0;">ValueDescription</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Care Provider Searchable Field</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">All fields</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Product Classification Attribute</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>Reference Object</p>
              <p>Reference Field API Name</p>
              <p>Status</p>
              <p>Is Hidden</p>
              <p>Display Type</p>
              <p>Value Decoder</p>
              <p style="margin-bottom:0;">Value Description</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Account</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Operating Hours</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Service Territory</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>Active</p>
              <p style="margin-bottom:0;">Address</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Service Appointment</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>Service Territory</p>
              <p>Appointment Type</p>
              <p>Description</p>
              <p>Scheduled Start</p>
              <p>Scheduled End</p>
              <p>Arrival Window Start</p>
              <p>Arrival Window End</p>
              <p>Address</p>
              <p style="margin-bottom:0;">Subject</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Service Territory Member</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>End Date</p>
              <p style="margin-bottom:0;">Operating Hours</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Work Type Group</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>Additional Information</p>
              <p style="margin-bottom:0;">Active</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Service Resource Skill</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>Skill Level</p>
              <p style="margin-bottom:0;">End Date</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Work Type</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>Block Time Before Appointment</p>
              <p>Block Time After Appointment</p>
              <p>Block Time Before Unit</p>
              <p>Block Time After Unit</p>
              <p>Time Frame Start Unit</p>
              <p>Time Frame End Unit</p>
              <p>Timeframe Start</p>
              <p>Timeframe End</p>
              <p style="margin-bottom:0;">Operating Hours</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Skill Requirement</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Skill Level</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Service Resource</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Active</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Time Slot</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Maximum Appointments</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Assigned Resource</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Required Resource</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Care Specialty</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Specialty Type</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Care Taxonomy</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Taxonomy Type</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Healthcare Payer Network</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Network Type</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Healthcare Provider</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Provider Type</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Formulary Item</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">Item Name</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Insurance Policy</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>Term Premium</p>
              <p>Total Term Fee Amount</p>
              <p>Standard Fee</p>
              <p>Standard Premium</p>
              <p>Original Effective From Date</p>
              <p>Original Effective To Date</p>
              <p>Standard Tax</p>
              <p>Source Quote</p>
              <p>Term Tax</p>
              <p>Term Fee</p>
              <p>Gross Written Premium</p>
              <p>Effective From Date</p>
              <p>Effective To Date</p>
              <p>Product</p>
              <p>Parent Policy</p>
              <p>Policy Code</p>
              <p>Transaction Type</p>
              <p style="margin-bottom:0;">Reference Policy Number</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e126 ">Insurance Policy Transaction</td>

            <td data-label="Field Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d92366e129 ">
              <p>Transaction Amount</p>
              <p>Transaction Fee</p>
              <p>Category</p>
              <p>Effective From Date</p>
              <p>Transaction Tax</p>
              <p style="margin-bottom:0;">Parent Transaction</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Select the object, and then select **Fields & Relationships**.
3. Select the field, and then click **Set Field-Level Security**.
4. For Medicare Sales Partner User, select **Visible**.
    
    Visible grants Read access for that field.
5. Save your changes.
6. Repeat these steps for each field in the table. For an object that lists all fields, set Visible on every field.
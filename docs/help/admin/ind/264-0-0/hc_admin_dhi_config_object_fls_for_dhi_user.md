---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb05adea5b3b3c99c17e1d0764ecc190fa7858315ceaa5514b1d8dce7fd46650
title: Configure the Field-Level Security Permissions for DHI Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_dhi_config_object_fls_for_dhi_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_dhi_config_object_fls_for_dhi_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03b77ca2df76296e6a77e31a5ab48199b63adab18ab3a00887f067c8abd045d5
description: Grant Visible access on the quote, census, and product fields that the DHI Partner User profile uses to create a quote and view pricing.
products:
  - Health
release: "264"
---
# Configure the Field-Level Security Permissions for DHI Users

Grant Visible access on the quote, census, and product fields that the DHI Partner User profile uses to create a quote and view pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d160300e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d160300e65 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d160300e65 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

 
| Object Name | Field Name |
| --- | --- |
| Quote | Quote Account, GroupCensusId, Calculation Status & Validation Result |
| Quote Line Item | Start Date, Billing Frequency, Subscription Term, Period Boundary,Custom Product Name,Validation Result, Product Instance Identifier,Net Unit Price, Net Total Price & Total Price |
| Group Census | All fields |
| Group Census Member | All fields |
| Group Census Member Plan | Is Stale For Policy Operation |
| Group Class | All fields |
| Contract Group Plan | Contract Group Parent Plan |
| Product Attribute Definition | Reference Object, Reference Field API Name,Status, Is Hidden, Display Type,Value Decoder & Value Description |
| Product Classification Attribute | Reference Object, Reference Field API Name,Status, Is Hidden, Display Type,Value Decoder & Value Description |

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Select the object, and then select **Fields & Relationships**.
3. Select the field, and then click **Set Field-Level Security**.
4. For DHI Partner User, select **Visible**.
    
    Visible grants Read access for that field.
5. Save your changes.
6. Repeat these steps for each field in the table. For an object that lists all fields, set Visible on every field. For Is Stale For Policy Operation on Group Census Member Plan, clear **Visible** for DHI Partner User.
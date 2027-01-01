---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad47eeeccba75acf2b60fd821aea9f2c792529df6dac89aa6b7d83aea899159b
title: Configure Units of Measure
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_pharmacy_benefits_verification_configure_unit_of_measure.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_pharmacy_benefits_verification_configure_unit_of_measure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a2dc0b596bda8209e443b48d55bed42432e8946f3329e22e5f822e3fe40c53f
description: Configure the units of measure for the medications that a healthcare practitioner prescribes to a patient.
products:
  - Life Sciences
release: "264"
---
# Configure Units of Measure

Configure the units of measure for the medications that a healthcare practitioner prescribes to a patient.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d92907e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d92907e66 ">To create a unit of measure type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d92907e66 ">Manage Pharmacy Benefits Verification permission set</td>

          </tr>
        </tbody>
      </table>

To create a unit of measure, you must first configure the picklist value for the Type field. Picklist values for Type aren’t provided by default. Based on the requirements of the organization, admins must add picklist values for the field in Object Manager.

1. Configure the picklist value for the Type field on the Unit of Measure object.
    1. From the object management settings for Unit of Measure object, go to Fields and Relationship.
    2. Select **Type**.
    3. In the Picklist Values section, click **New**.
    4. Add the required values for the picklist, and save your changes.
        
        For instance, add a type value Weight for weight-related units of measure, add Amount for amount-related units of measure, or add Volume for volume-related units of measure.
2. Create Unit of Measure records.
    
    1. From the App Launcher, find and select **Unit of Measure**.
    2. Click **New**.
    3. Enter a name and mg as unit code for the unit of measure.
    4. Select **Weight** as the type.
    5. Save your changes.
    6. Repeat these steps to add mL, and Each unit code values.
    
    To successfully create an electronic verification request, you must include mg, mL, and Each as the unit of measures.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd6ecccba6a8e4b6b4cfb17ffa2813896618976e231ba6f19101e118f01cd7f4
title: Connect Healthcare Practitioners with Facilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_create_healthcare_practitioner_facility_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_create_healthcare_practitioner_facility_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1f7a94f3d5c50e35f9ec1db6ed88ace57225d03a16df1a9dedcd129eb840e70
description: Define the relationship between a practitioner and a facility or organization by creating a healthcare practitioner facility record to represent the set of services that a practitioner provides at that facility or for that organization.
products:
  - Life Sciences
release: "264"
---
# Connect Healthcare Practitioners with Facilities

Define the relationship between a practitioner and a facility or organization by creating a healthcare practitioner facility record to represent the set of services that a practitioner provides at that facility or for that organization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114109e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114109e66 ">To use Provider Relationship Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114109e66 ">Health Cloud Provider Relationship Management</td>

          </tr>
        </tbody>
      </table>

A healthcare practitioner facility record specifies the facility’s account record and the practitioner’s contact record. Create multiple records if a practitioner works for more than one facility or organization.

If the healthcare practitioner provides primary care to the patient, make sure you select the Primary Care Physician checkbox.

1. From the App Launcher, find and select **Healthcare Practitioner Facilities**.
2. Click **New**.
3. For Practioner Facility Name, enter a name such as Dr Meera Kaling at StayHealthy Hospital. We recommend you establish this naming convention or a similar naming convention for these records.
4. Select **Active**.
5. For Account, specify the account associated with the practitioner facility.
6. For Practitioner, specify the practitioner that works at the facility. If you created a person account for the practitioner, select it in this field. Otherwise select the practitioner's contact record.
7. If the facility is the practitioner's primary facility, select **Primary Facility**.
8. If the practitioner provides primary care, select **Primary Care Physician**.
9. Add other relevant information, and then save your changes.
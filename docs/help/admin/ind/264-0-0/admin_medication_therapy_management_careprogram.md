---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5eefd749b9649c7ef4b69af71c5878fa2041ef402550354f266978fd4a6d5e36
title: Create Care Programs for Medication Therapy Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_medication_therapy_management_careprogram.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_medication_therapy_management_careprogram.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bab013be544a05ef2874e093f374f68e9842db7ebed30e6fb2c8ac729591f932
description: Use Health Cloud’s Care Program feature to create a care program for medication therapy reviews for the corresponding year. Pharmacists can conduct comprehensive and targeted medication reviews for patients who meet eligibility criteria and are enrolled in the care program.
products:
  - Health
release: "264"
---
# Create Care Programs for Medication Therapy Review

Use Health Cloud’s Care Program feature to create a care program for medication therapy reviews for the corresponding year. Pharmacists can conduct comprehensive and targeted medication reviews for patients who meet eligibility criteria and are enrolled in the care program.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d209040e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d209040e66 ">To create care program and care program enrollee records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d209040e66 ">Create and Edit on Care Program and Care Program Enrollee objects</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select Care Programs.
2. Click **New**.
3. Enter the name, start date, and other important details about the medication therapy management care program.
4. Save your changes.

Next, go to Care Program Enrollee and create records for patients who are eligible and enrolled in the care program.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note If eligibility rules are set up for the care program using Data Processing Engine or Business Rules Engine, patients are auto-enrolled and care program enrollee records are auto-created.
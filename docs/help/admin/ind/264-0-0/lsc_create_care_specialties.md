---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0fef3b436676fa27657aecfedef95a8507d54f4583a7f982ddd122d54c6063c
title: Create Care Specialty Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_create_care_specialties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_create_care_specialties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb70ad3680d3d8d429bbe85f0926d32926f552aacd8da6c1f4cc0522a505105f
description: Healthcare providers can have multiple specialties and subspecialties. Create care specialty and healthcare provider specialty records to represent them. You can also classify specialties and subspecialties using taxonomy records.
products:
  - Life Sciences
release: "264"
---
# Create Care Specialty Records

Healthcare providers can have multiple specialties and subspecialties. Create care specialty and healthcare provider specialty records to represent them. You can also classify specialties and subspecialties using taxonomy records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud or Life Sciences Cloud, and Einstein GPT Platform and Einstein GPT Prompt Builder Add-On licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d72834e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d72834e67 ">To use Provider Relationship Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d72834e67 ">Health Cloud Provider Relationship Management</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Care Specialties** to create care specialty records that store general provider specialty codes and descriptions. For example, 02 - Physician/General Surgery.
2. From the App Launcher, find and select **Care Taxonomies** to create care taxonomy records that store a static list of taxonomy codes..
3. From the App Launcher, find and select **Care Specialty Taxonomies** to create records that define the relationship between a care specialty and a care taxonomy.
4. From the App Launcher, find and select **Healthcare Provider Specialties** to create healthcare provider specialty records to store the specialties for a practitioner or a provider organization.
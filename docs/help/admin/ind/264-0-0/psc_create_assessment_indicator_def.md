---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b435e2b4ec22edc6319a2d2b173080e9f889a680e1c393c0b8bdf41cf992ecd3
title: Create Assessment Indicator Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_assessment_indicator_def.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_assessment_indicator_def.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9cb132b8fc415a3005402ba23895883cbee2a2de5af5961d2b64095cb34b34d
description: Define the conditions that inspectors evaluate to ensure code compliance.
products:
  - Public Sector
release: "264"
---
# Create Assessment Indicator Definitions

Define the conditions that inspectors evaluate to ensure code compliance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119555e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119555e60 ">To create assessment indicator definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119555e60 ">Public Sector Access OR Public Sector Field Access OR Industries Visit</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119555e60 ">To create assessment indicator defined values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119555e60 ">Industries Visit</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119555e60 ">To create regulatory code assessment indicators:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119555e60 ">Public Sector Access OR Public Sector Field Access</td>

          </tr>
        </tbody>
      </table>

Assessment indicator definitions represent the conditions that inspectors check to determine whether a business or site complies with regulatory codes. Assessment indicator definitions are included in checklists of tasks that inspectors complete during an onsite visit to evaluate code compliance. Assessment indicator definitions can be yes-or-no questions (Boolean), picklists, text, or other field types. Relate each assessment indicator definition to its applicable regulatory code so that inspectors can check the code when they're evaluating the assessment indicator criteria on a site visit. Examples of assessment indicator definitions are:

- Is the license for each barber at the establishment displayed in a conspicuous place?
- Are the restrooms properly vented?
- What is the sign-in procedure for visitors?

To create an assessment indicator definition:

1. From the App Launcher, find and select **Assessment Indicator Definitions**.
2. Click **New**.
3. Enter a name. For example, enter Is the license for each barber at the establishment displayed in a conspicuous place?
4. Select an indicator field type. For example, select **Boolean**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note Use multi-select picklists to capture multiple options for one regulatory code. For example, create a multi-select picklist assessment indicator definition to record a list of prohibited chemicals stored in the public areas of a salon.
5. Save your changes.
6. For multi-select picklist assessment indicator definitions, create defined values.
    
    1. On the assessment indicator definition record page, go to the Assessment Indicator Defined Value related list.
    2. Click **New**.
    3. Enter a value and sequence. For a picklist to capture chemicals stored in a public area, for example, for Value, enter Bleach, and for sequence enter 1.
    4. Save your changes.
    
    Next, relate a regulatory code to the assessment indicator definition.
7. On the assessment indicator definition record page, go to the Regulatory Code Assessment Indicators related list.
8. Click **New**.
9. Search for and select the regulatory code that applies to the assessment indicator definition. For example, for the assessment indicator definition Is the license for each barber at the establishment displayed in a conspicuous place?, select **Article 10.7397**.
10. Save your changes.

#### See Also

- [Create Violation Types](https://help.salesforce.com/s/articleView?id=ind.psc_create_violation_type.htm&release=264.0.0&type=5 "Represent the various types of violations recorded during inspections for license and permit applications.")
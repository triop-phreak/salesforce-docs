---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e79282180337f51bcf1eeb197caf9815ddb2cc7ea58859479b26e7e3183bd211
title: Set Up the Eligibility Assessment Flow for Your Benefit Assistance Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_set_up_eligibility_assessment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_set_up_eligibility_assessment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19c91fdb753dbca3c75345ed5b1251e408741c8c8db9998f5e99ab3471c58e7a
description: To specify eligibility criteria and set up the assessment, customize the Omniscript, create a decision matrix, build an expression set, and activate the Omniscript.
products:
  - Public Sector
release: "264"
---
# Set Up the Eligibility Assessment Flow for Your Benefit Assistance Site

To specify eligibility criteria and set up the assessment, customize the Omniscript, create a decision matrix, build an expression set, and activate the Omniscript.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d127845e67">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127845e67 ">To create and edit Omniscripts:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127845e67 ">OmniStudio Admin</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127845e67 ">To create decision matrices and expression sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127845e67 ">Rule Engine Designer</td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d127845e67 ">To activate Omniscripts:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d127845e67 ">OmniStudio Admin</td>

            </tr>
          </tbody>
        </table>

## Customize the Eligibility Assessment Omniscript Template

Customize the Omniscript template that constituents use to assess their eligibility for benefits. Constituents complete this form by selecting Benefit Finder on your benefit assistance Experience Cloud site.

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **BenefitAssistance/AssessEligibility** and then select **Find Applicable Benefits (Version 1)**.
3. Click **New Version**.
4. Click **Edit**.
5. Enter a name and language for the new version of the Omniscript.
6. For Type and SubType, keep the default values, BenefitAssistance and AssessEligibility, respectively.
7. Save your changes.
8. For each step and expression set in the Omniscript that you want to configure, expand the step, select the element, and change properties such as name, label, and instructions as needed.

## Create a Decision Matrix to Define Benefit Eligibility Criteria

Set the income threshold that's used to determine whether an applicant is eligible for benefits.

1. From the App Launcher, find and select **Lookup Tables**.
2. Click **New**, and then select **Decision Matrix**.
3. Click **Next**.
4. For Name, enter PrescreeningForBenefits\_PovertyGuideline.
    
    Use this name for the decision matrix, because it’s referenced in the eligibility assessment Omniscript.
5. For Type, select **Standard**.
6. Save the matrix.
7. On the Related tab of the decision matrix record page, select version 1 of the matrix.
8. To define your input and output data, add columns to the matrix.
    
    1. Click **Add Column**. For Column Header, enter NumberOfHouseholdMembers, for Header Type select **Input**, and for Data Type select **Number**.
    2. Click **Add Column**. For Column Header, enter AnnualIncomeLimit, for Header Type select **Output**, and for Data Type select **Currency**.
    3. Click **Done**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
    
    Important Use these column headers, which are referenced in the eligibility assessment expression set. You can change the values if necessary.
9. Add these rows for input and output data values.
    
     
    | Input Data | Output Data |
    | --- | --- |
    | NumberOfHouseholdMembers (Number) | AnnualIncomeLimit (Currency) |
    | 1 | 19320 |
    | 2 | 26130 |
    | 3 | 32940 |
    | 4 | 39750 |
    | 5 | 46560 |
    | 6 | 53370 |
    | 7 | 60180 |
    | 8 | 66990 |
10. Activate the decision matrix.

## Build the Eligibility Assessment Expression Set

Create the expression set from a template.

1. From the App Launcher, find and select **Expression Set Templates**.
2. Select **PSSExpCloud\_PrescreeningForBenefits**, and then click **Save As**.
3. In the expression set builder, set the properties for the expression set version.
    1. Click ![Expression Set Properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_properties_gear_icon.png), and then enter a start date time and an end date time for the expression set version.
    2. Enter a rank number.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note When more than one enabled version matches an expression set call and the date-time periods overlap, the version with the highest rank is chosen. For example, if two enabled versions have the rank values 1 and 2, the version with rank 2 is chosen.
4. Save and activate the expression set.

## Activate the Eligibility Assessment Omniscript

Finally, activate the eligibility assessment Omniscript.

1. From the App Launcher, find and select **Omniscripts**.
2. Expand **BenefitAssistance/AssessEligibility** and then select **Find Applicable Benefits (Version 1)**.
3. Click **Activate Version**.
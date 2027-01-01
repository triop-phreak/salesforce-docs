---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba55050f4d78b188a4ab6c9a8e693c2cb763387686f2d4edec46f751dcf4735e
title: Benefit Recertification Flow Prerequisites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recertification_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recertification_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eb1862450066110ea3ab05950646ede0a0b5d329968e3c7dae19206741cd0cca
description: Before you set up the benefit recertification guided flow in Public Sector, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Benefit Recertification Flow Prerequisites

Before you set up the benefit recertification guided flow in Public Sector, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

1. Complete the [Benefit Management Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_management_prerequisites.htm&release=264.0.0&type=5 "Before you set up benefit management in Public Sector, complete the prerequisites.").
2. [Deploy the Benefit Management Discovery Framework Template](https://help.salesforce.com/s/articleView?id=ind.psc_deploy_benefit_mangement_discovery_framework_template.htm&release=264.0.0&type=5 "Deploy version 5 or later of the Discovery Framework sample template for benefit management in Public Sector.").
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_important.png)
    
    Important Make sure that you deploy version v5 of the sample template.
3. [Set up the Benefit Application Intake flow](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_benefit_application_using_discovery_framework.htm&release=264.0.0&type=5 "Use Discovery Framework assessment questions and Omniscripts to capture information from constituents who apply for a benefit. Store assessment questions responses in Salesforce objects using Omnistudio Integration Procedures and Omnistudio Data Mappers. Capture effective start and end dates when you store income and expense data. Use Business Rules Engine to automate benefit eligibility determination.").
4. [Create an Apex Class to Identify Incomes of Removed Household Members](https://help.salesforce.com/s/articleView?id=ind.psc_create_TransformIncomeRecords_class.htm&release=264.0.0&type=5 "When recertifying for a benefit or reporting a change of circumstances, if constituents remove members from their household, the incomes of the removed members must be omitted from the household income. The TransformIncomeRecords Apex class finds and flags the incomes of removed members in the household income details that the applicant previously declared. The UpdateHouseholdIncomeList Integration Procedure calls the Apex class and uses the flags to create a list of incomes of existing members and a list of incomes of removed members. The guided flow shows the two lists to the applicant so that they can review the information.").
5. Add the Start Recertification From field to the Benefit page layout. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

## Enable Data Pipelines

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10751e152">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10751e152 ">To enable Data Pipelines:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10751e152 ">Customize Application AND Data Pipelines Base User</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Data Pipelines, and then select **Get Started**.
2. Turn on **Data Pipelines**.
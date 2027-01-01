---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80c0b5ea3462163ee388ce6de38e822e57c06e712fcde04d2a02f6c7fdd3ec31
title: Prerequisites for Investigative Case Management Complaint Intake
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_complaint_judicial_investigative_cases_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_complaint_judicial_investigative_cases_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 306c6cb3fd114be590ddda19aead4c3e6339244520eb3e08b68ac9092031b075
description: Before you set up complaint intake for investigative cases, complete the prerequisites.
products:
  - Public Sector
release: "264"
---
# Prerequisites for Investigative Case Management Complaint Intake

Before you set up complaint intake for investigative cases, complete the prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d42476e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42476e63 ">To view permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42476e63 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d42476e63 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d42476e63 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. Enable case proceedings and evidence management. See [Investigative Case Management Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_investigative_case_management_prerequisites.htm&release=264.0.0&type=5 "Before you set up Investigative Case Management in Public Sector, complete the prerequisites. Enable care plans and program and benefit management settings only if you plan to use care plans and manage investigative cases for social programs. With Salesforce Go, you can set up and configure Investigative Case Management from one streamlined setup location.").
2. Assign permissions for complaint intake.
    1. Assign the Case Proceedings permission set to admins who configure complaint intake for investigative cases.
    2. Assign these permission sets to caseworkers and other users who work with complaints for investigative cases.
        
        - Case Proceedings
        - Complaints Management Access
        - Evidence Management
        - Interaction Summary
        - Omniscript User
        
        See [View and Assign Permission Sets in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_permsets.htm&release=264.0.0&type=5 "Understand permission sets in Public Sector and how to assign them to users.").
3. [Configure regulatory authorizations](https://help.salesforce.com/s/articleView?id=ind.psc_configure_license_authorization.htm&type=5&language=en_US) and [create regulatory codes](https://help.salesforce.com/s/articleView?id=ind.psc_create_a_regulatory_code.htm&type=5&language=en_US).
4. Create an Experience Cloud site based on the Benefit Assistance template. See [Benefit Assistance Site Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance_comm_settings.htm&release=264.0.0&type=5 "Before you create a benefit assistance site from the Experience Cloud site template, complete the prerequisites.") and [Build a Benefit Assistance Experience Cloud Site in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_benefit_assistance_comm_template.htm&release=264.0.0&type=5 "Create an Experience Cloud site where constituents can apply and recertify for benefits, report a change of circumstances, and file complaints.").
5. On your Customer Community profile, for the Case and Public Complaint objects, enable read, create, and edit access. See [Edit Object Permissions in Profiles](https://help.salesforce.com/s/articleView?id=platform.perm_sets_object_perms_edit.htm&type=5&language=en_US).
6. Configure these sharing settings so that constituents can use the case proceedings Omniscripts on your benefit assistance site. See [Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&type=5&language=en_US).
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d42476e212-option" id="d42476e216"><strong>Object</strong></th><td style="vertical-align:top;" headers="d42476e212-desc d42476e216"><strong>Default External Access</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d42476e212-option" id="d42476e231">Assessment</th><td style="vertical-align:top;" headers="d42476e212-desc d42476e231">Public Read/Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d42476e212-option" id="d42476e240">Assessment Question</th><td style="vertical-align:top;" headers="d42476e212-desc d42476e240">Public Read Only</td></tr><tr class=""><th style="vertical-align:top;" headers="d42476e212-option" id="d42476e249">Assessment Question Response</th><td style="vertical-align:top;" headers="d42476e212-desc d42476e249">Public Read/Write</td></tr><tr class=""><th style="vertical-align:top;" headers="d42476e212-option" id="d42476e258">Omni Data Transformation</th><td style="vertical-align:top;" headers="d42476e212-desc d42476e258">Public Read Only</td></tr><tr class=""><th style="vertical-align:top;" headers="d42476e212-option" id="d42476e268">Omni Process</th><td style="vertical-align:top;" headers="d42476e212-desc d42476e268">Public Read Only</td></tr><tr class=""><th style="vertical-align:top;" headers="d42476e212-option" id="d42476e277">Omni UI Card</th><td style="vertical-align:top;" headers="d42476e212-desc d42476e277">Public Read Only</td></tr><tr class=""><th style="vertical-align:top;" headers="d42476e212-option" id="d42476e286">Regulatory Authority</th><td style="vertical-align:top;" headers="d42476e212-desc d42476e286">Public Read Only</td></tr><tr class=""><th style="vertical-align:top;" headers="d42476e212-option" id="d42476e295">Regulatory Authorization Type</th><td style="vertical-align:top;" headers="d42476e212-desc d42476e295">Public Read Only</td></tr></tbody></table>

After completing the prerequisites, [Set Up Complaint Intake for Investigative Case Management](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_complaint_intake_justice_investigative_cases.htm&release=264.0.0&type=5 "Deploy the Discovery Framework sample template and activate the Complaint Intake and other required Omniscripts.").
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05b7b90fb6623f8af8d2c38533a01ca3b729b3e2f8aa778d6974918c17262475
title: Compliance Regulations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_regulations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e52d5298c05ed7ec8a9fac6ce57e89605e43818c26d1e0df8d07e50a41b440f
description: Give your compliance officers a centralized workspace to define, manage, and track regulations. To keep compliance records accurate and synced, link regulation versions to their clauses. Map business processes directly to these clauses, making it easy to see exactly how new changes impact your daily operations. When a regulation is updated, publish the updated regulation versions and inform stakeholders about the rules and guidelines. Activate the new version on its effective date, and retire the old one to maintain a clear, up-to-date roadmap of your current requirements.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Compliance Regulations

Give your compliance officers a centralized workspace to define, manage, and track regulations. To keep compliance records accurate and synced, link regulation versions to their clauses. Map business processes directly to these clauses, making it easy to see exactly how new changes impact your daily operations. When a regulation is updated, publish the updated regulation versions and inform stakeholders about the rules and guidelines. Activate the new version on its effective date, and retire the old one to maintain a clear, up-to-date roadmap of your current requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

Compliance officers need to manage the lifecycle of regulation versions and clause versions effectively. Knowing the permissible status transitions helps them plan and execute updates, reviews, and retirements in a structured manner.

Here are the possible status values, number of valid records, and transitions for Regulation Version and Regulation Clause Version Record:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1832e73">Status</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1832e76">Valid Records</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d1832e79">Possible Transitions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e73 ">Draft</td>

          <td data-label="Valid Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e76 ">Multiple regulation version records for a regulation and regulation clause
            version records for a regulation clause exist in draft state.</td>

          <td data-label="Possible Transitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e79 "><a name="business_compliance_suite_regulations__ul_jhf_vg5_zdc"><!-- --></a>
            <ul id="business_compliance_suite_regulations__ul_jhf_vg5_zdc">
              <li>Draft to Published</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e73 ">Published</td>

          <td data-label="Valid Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e76 ">One regulation version record for a regulation and regulation clause version
            record for a regulation clause exist in published state.</td>

          <td data-label="Possible Transitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e79 "><a name="business_compliance_suite_regulations__ul_e3z_sg5_zdc"><!-- --></a>
            <ul id="business_compliance_suite_regulations__ul_e3z_sg5_zdc">
              <li>Published to Draft</li>

              <li>Published to Active</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e73 ">Active</td>

          <td data-label="Valid Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e76 ">One regulation version record for a regulation and regulation clause version
            record for a regulation clause exist in active state.</td>

          <td data-label="Possible Transitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e79 "><a name="business_compliance_suite_regulations__ul_tgy_wg5_zdc"><!-- --></a>
            <ul id="business_compliance_suite_regulations__ul_tgy_wg5_zdc">
              <li>Active to Retired</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e73 ">Retired</td>

          <td data-label="Valid Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e76 ">Multiple regulation version records for a regulation and regulation clause
            version records for a regulation clause can exist in retired state.</td>

          <td data-label="Possible Transitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d1832e79 ">NA</td>

        </tr>
      </tbody>
    </table>

![Understanding Regulation Management for New Regulations and
Amendments](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_compliance_suite-264-0-0-production-enus/bad6cbd7-ce7a-4c6b-b683-769c72c9cf72/images/icon_example.png)

Understanding Regulation Management for New Regulations and Amendments

To understand how regulations and their clauses are managed over time, let’s consider two primary scenarios: introducing a new regulation and amending an existing one.

- Introducing a New Regulation:
    
    On Day 0, a regulatory authority publishes a new regulation, RegA. This regulation includes about 100 clauses outlining specific requirements and conditions.
    
    As a compliance officer, the first step is to create a record for the new regulation. This action generates a version, RegA\_V1, in the Regulation Versions record list.
    
    In the Regulation Clauses record list, the compliance officer creates all the clauses for RegA: "RegAC1", "RegAC2", "RegAC3", and so on, i. Creating these clauses generates clause version records as "RegAC1\_V1", "RegAC2\_V1", "RegAC3\_V1", and so on, ensuring that the initial state of the regulation and its clauses is well-documented.
    
    After mapping the clause version records to RegA\_V1, the final step is to publish and activate the regulation version to enforce the regulation across the company.
- Amendment of an Existing Regulation:
    
    Fast forward to Day 1500, and the regulatory authority modifies certain conditions in RegA and publishes new amendment.
    
    A compliance officer clones the existing version, RegA\_V1, to create a new version, RegA\_V2. The new version, RegA\_V2, retains all the mappings associated with the regulation clause versions from the existing version, RegA\_V1. Next, the officer incorporates all the updates specified in the amendment into RegA\_V2.
    
    The compliance officer identifies the affected clauses. In this example, out of 100 clauses, 10 clauses have changed, 2 clauses have been removed, and 3 new clauses have been added. To manage the updates for:
    
    - Changed Clauses: The compliance officer clones the clause versions of the 10 affected clauses and maps them to RegA\_V2.
    - Removed Clauses: The compliance officer removes the mapping of the 2 removed clause versions from RegA\_V2, ensuring they're no longer part of the new regulation version.
    - New Clauses: The compliance officer creates new regulation clauses for the 3 newly added clauses. These new clauses automatically generate their clause version records and are then mapped to RegA\_V2.After adding the amendments, the compliance officer retires the previously active regulation version and then publishes and activates the new regulation version as the effective date approaches.

By using the structured approach, compliance officers make sure that all changes are accurately documented and that the current version of the regulation reflects the latest requirements and conditions.

- **[Create Regulations and Associate Them with Business Operations Processes](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_creation.htm&release=264.0.0&type=5)**  
    Integrate regulations into your operational workflows so that your front-line staff can execute business processes smoothly and stay compliant. Create regulatory authority records, regulation and regulation versions, and regulation clauses and their versions. Establish a link between regulation clause versions and a regulation version. To ensure compliance within your organization, publish the regulation versions and map business operations processes to regulation clause versions.
- **[Manage Amendments in Regulations](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_amendments.htm&release=264.0.0&type=5)**  
    Updating an existing regulation clause and adding a new regulation clause are essential tasks for maintaining compliance and operational efficiency. When regulations change, compliance officers update the existing clauses to reflect new requirements. They review the current clause, make necessary adjustments, and make sure that all stakeholders are informed of the changes. Adding a new regulation clause involves identifying gaps or new compliance needs, drafting the new clause, and integrating the amendments into the existing regulatory framework. Both activities help mitigate risks, ensure legal compliance, and keep the company aligned with industry standards.
- **[Activate a Published Regulation Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_activate_regulation_version.htm&release=264.0.0&type=5)**  
    To ensure compliance, a compliance officer can activate the regulation version on its effective date. When you activate the regulation version, the regulation clause versions mapped to the regulation version are also activated. This workflow guarantees that all relevant regulations and clauses are enforced from the specified date.
- **[Retire a Regulation Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_retire_regulation_version.htm&release=264.0.0&type=5)**  
    Retire a regulation version when it's no longer in effect or a new version is published by regulatory authorities. Compliance officers can retire outdated regulation versions and regulation clause versions from their respective record pages. When a regulation version and clause version are activated, the option to retire appears on their respective record pages.
- **[Transition Criteria for Regulation Record Status](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_version_transition.htm&release=264.0.0&type=5)**  
    Learn about the scenarios and rules governing the status transition of Regulation Version and Regulation Clause Version records.
- **[Bulk Update a Regulation Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_regulation_bulk_update.htm&release=264.0.0&type=5)**  
    Bulk update the status field on regulation clause version records that are associated with a regulation version.
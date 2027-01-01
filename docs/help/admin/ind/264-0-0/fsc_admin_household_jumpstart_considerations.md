---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c74f98213519a3eaf77f52e66b967c0f227ea2a97d2a0648a0b6c3b49214967f
title: Considerations for Using Household Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_household_jumpstart_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_household_jumpstart_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f328d4dce63404003874af756f46be114852997d67fef68f501d6e6933da5a1
description: Before you install Household Solution, review these considerations.
products:
  - Financial Services
release: "264"
---
# Considerations for Using Household Solution

Before you install Household Solution, review these considerations.

## Considerations and Limitations

- Install the solution in a new org. Installing it in an existing org may cause deployment errors.
- Salesforce recommends starting in a sandbox to verify that the installed configuration meets your needs before rolling it to production. To deploy to a production org, your Apex code must have at least 75% code coverage.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)
    
    Note The initial setups that install data and metadata are unavailable in active production orgs and Government Cloud orgs.
- If the installation fails, view the logs to resolve issues. If the problem persists, contact Salesforce Customer Support.
- The solution deploys sample data. Install the solution in a sandbox, Developer Edition org, or FSC Trial org to explore features.
- The Financial Account Management Standard Objects setting helps you access the Financial Account and related standard objects. If you’re currently using objects from the Financial Services Cloud Managed package, then plan your metadata and data migration before you start using the standard Financial Account and its related objects. For more information, see [Considerations for Using Financial Account Management Standard Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_object_considerations.htm&language=en_US).
- Sample configurations and data deployed by Household Solution aren't automatically removed. To prevent data conflicts, manually delete the sample data before adding production data.

## Troubleshooting Installation Issues

To resolve Household Solution installation issues, try these solutions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123640e72">Issue</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123640e75">Possible Resolution</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Issue" class="slds-cell-wrap" style="vertical-align:top;" headers="d123640e72 ">Unable to complete Household Solution installation. Person account record insert
              operation failed.</td>

            <td data-label="Possible Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d123640e75 ">
              <ul>
                <li>Before you start the installation, make sure that you <a href="https://help.salesforce.com/s/articleView?id=sales.account_person_enable.htm&amp;language=en_US" target="_blank">enable Person Accounts</a>.</li>

                <li>After enabling person accounts, make sure that you <a href="https://help.salesforce.com/s/articleView?id=platform.users_profiles_record_types.htm&amp;language=en_US" target="_blank">assign the record type to user profiles</a>.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>
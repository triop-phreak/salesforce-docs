---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3eafd80e2268c5b14998133fa5500d8f7fe5fad1cf55b20e12c606cf711de92e
title: Create Stage Definitions from Financial Intermediaries Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_lending_create_stage_definitions_from_financial_intermediaries_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_lending_create_stage_definitions_from_financial_intermediaries_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9de53d74667a8a10edf7a0c3b4ba977a8e242446bd02e9ee2606f5e2f28246b1
description: Orchestrate the partner lifecycle by creating stage definitions for intermediary firm and employee onboarding. Map transitions and automate progress from registration to approval. Use prebuilt templates to standardize workflows, or add custom logic to meet compliance requirements.
products:
  - Financial Services
release: "264"
---
# Create Stage Definitions from Financial Intermediaries Templates

Orchestrate the partner lifecycle by creating stage definitions for intermediary firm and employee onboarding. Map transitions and automate progress from registration to approval. Use prebuilt templates to standardize workflows, or add custom logic to meet compliance requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112857e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112857e65 ">To configure stage definition:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112857e65 ">Stage Management Design User</td>

          </tr>
        </tbody>
      </table>

The stage definition templates for Financial Intermediaries provide stage transitions but no predefined step definitions. Extend these stage templates and add custom logic to align the onboarding process with your specific business requirements.

1. From Setup, find and select **Stage Definition**.
2. Click **New**.
3. Select Use a template and click **Next**.
4. Select **Financial Intermediary Firm Onboarding** and click **Next**.
5. Enter the stage definition name and developer name.
6. Select the appropriate record type.
7. Click **Next**.
8. Configure the Stage Mapping.
    
    Review the map values and manually add any missing stages if the stage value isn’t present.
9. Save your changes for each individual step definition.
10. Click **Publish**.
11. To set up intermediary employee onboarding, repeat steps 1 through 9, selecting the **Financial Intermediary Employee Onboarding** template.
12. Add and activate the stage definition assignment.

Add the Record Stage Overview component to the Application Form record page to view the various stages of the intermediary firm and employee onboarding.
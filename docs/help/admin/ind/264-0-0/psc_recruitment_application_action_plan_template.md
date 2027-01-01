---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91739e9c023c41b6684df52596001889eccac749a08625768badb7ccf50a1c84
title: Create an Action Plan Template for a Job Application
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_application_action_plan_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_application_action_plan_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13dcb3e27bd5f56e0b7098666cf9c3505651f67f054883ed3ee67bcb1a27ad7f
description: Create an action plan template and add intake form sections for each section to include in a job application. Link each intake form section to a relevant application stage definition.
products:
  - Public Sector
release: "264"
---
# Create an Action Plan Template for a Job Application

Create an action plan template and add intake form sections for each section to include in a job application. Link each intake form section to a relevant application stage definition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d116744e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d116744e48 ">To create an action plan template:</td>
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d116744e48 ">Action Plans</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d116744e48 ">To add intake form sections:</td>
            <td dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d116744e48 ">Talent Recruitment Management Specialist Access</td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Action Plan Templates**.
2. Click **New**.
3. Enter a name and description for the action plan template.
4. Select **Industries** as the action plan type.
5. Select **Application Form** as the target object.
6. Save your changes.
7. Add an intake form section.
    1. On the action plan template record page, on the Items tab, click **New Intake Form Section**.
    2. Enter a name for the intake form section.
    3. In Application Stage Definition, search for and select the application stage definition for the section to include in the form.
    4. If the section is mandatory for applicants to complete, select **Required**.
    5. Save your changes.
8. Similarly, add more intake form sections to the template, and reorder them as desired.
9. Publish the template.
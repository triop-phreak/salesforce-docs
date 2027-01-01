---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0589ac0e8beb9c7528e82222c8cb5525f2b5fc7dc01df6db8ce14880e5928cd
title: Add the Record Stage Overview Lightning Component to Record Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_india_lending_add_record_stage_overview_lightning_component_to_record_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_india_lending_add_record_stage_overview_lightning_component_to_record_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 47110a07171dd339822bbd2a0100799f23357f1b186b00901dd01e2e41b7cb0a
description: Give your users a comprehensive view of the stages and the steps to be performed in each phase of the loan origination business workflow.
products:
  - Financial Services
release: "264"
---
# Add the Record Stage Overview Lightning Component to Record Pages

Give your users a comprehensive view of the stages and the steps to be performed in each phase of the loan origination business workflow. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d354717e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d354717e69 ">To view the Record Stage Overview lightning component in the Lightning App Builder,
              and to add to the lightning component to the party profile, applicant, and application form
              record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d354717e69 ">
              <p>Customize Application AND View Setup and Configuration</p>
              <p>AND</p>
              <p>Stage Management Design User</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard </p>
              <p>OR Financial Services Cloud Extension OR </p>
              <p style="margin-bottom:0;">FSC Sales OR FSC Service OR FSC Sales and Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d354717e69 ">To access the Record Stage Overview lightning component on the party profile,
              applicant, and application form record pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d354717e69 ">
              <p>Stage Management User</p>
              <p>AND</p>
              <p>Financial Services Cloud Standard </p>
              <p>OR Financial Services Cloud Extension OR </p>
              <p style="margin-bottom:0;">FSC Sales OR FSC Service OR FSC Sales and Service</p>
            </td>

          </tr>
        </tbody>
      </table>

Add the Record Stage Overview component to the party profile, applicant and application form record pages

1. From the object management settings for Party Profile, go to Lightning Record Pages.
2. Select **Party Profile Record Page**.
3. Click **Edit**.
4. In the Components tab, locate the Record Stage Overview component and drag it onto the record page canvas.
5. Save your changes, and then activate the page, if necessary.
6. Similarly, add the Record Stage Overview component to the applicant and application form record page layouts.
    
    The Record Stage Overview component shows a kanban view of the stages and the steps to be performed in each stage of the loan origination business workflow.
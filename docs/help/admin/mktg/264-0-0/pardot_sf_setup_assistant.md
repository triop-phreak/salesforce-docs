---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b5eb4b709076a0d2706636ca71170ffed781857ec595e284a04e1b0ab942c806
title: Enable Account Engagement in Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_setup_assistant.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_setup_assistant.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a286578efafb5789b8d14f4819722c977a2e61ef97a36e52ac2be86368530cf
description: A Salesforce admin must enable new business units and appoint an Account Engagement admin. If you have multiple business units, appoint an Account Engagement admin to each unit.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Enable Account Engagement in Salesforce

A Salesforce admin must enable new business units and appoint an Account Engagement admin. If you have multiple business units, appoint an Account Engagement admin to each unit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40539e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40539e65 ">To enable <span>Account Engagement</span> for your org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40539e65 ">Customize Application and Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40539e65 ">To create business units:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40539e65 ">Customize Application and Modify All Data</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important The admin assigned to set up the business unit can’t be changed and their name can’t be edited. If that user is removed from Account Engagement or their role is updated, their name remains as a historical record on the business unit setup page.

1. From Marketing Setup, under Business Unit Setup, click **Assign Admin**.
2. Name your business unit and assign your Account Engagement admin. If you’re working with multiple business units, we recommend setting up one business unit at a time.
3. Save your changes. After you save, the admin receives an email to start the setup process for their business unit.
4. In Marketing Setup click **Setup Assistant** and turn on Account Engagement in your Salesforce org to make the Lightning app available only to your Account Engagement admins.

After you complete provisioning and admin assignment, contact your Account Engagement admin to make sure they received the email to set up their assigned business unit. Work closely with your Account Engagement admin to complete key setup tasks, such as setting up Salesforce User Sync.
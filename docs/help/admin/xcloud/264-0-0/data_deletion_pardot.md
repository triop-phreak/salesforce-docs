---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9061e7b196ca015778bb9885d47f3c365fa0ee16acc07293324707abd58a3ccf
title: Data Deletion in Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_deletion_pardot.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_deletion_pardot.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f738e1572c7432930e20d7c25dda5709295244bc8171063d7bde1f92e858c6e2
description: To comply with data protection and privacy regulations, you can delete customers’ personal data. Review these examples of common requests and things to consider. Then make a plan of action to comply with the regulations that apply to you.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Data Deletion in Account Engagement

To comply with data protection and privacy regulations, you can delete customers’ personal data. Review these examples of common requests and things to consider. Then make a plan of action to comply with the regulations that apply to you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

Here are a few of the most common regulations that are important to companies collecting and processing customer data.

- General Data Protection Regulation (GDPR), European Union
- Personal Information Protection Act (PIPA), Japan
- California Consumer Privacy Act (CCPA), United States
- Privacy Act, Australia

If you have customers or users who want the data that you’ve collected on them deleted, review these common requests and the procedures related to them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13197e75">Common Customer Request</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13197e78">Actions to Consider</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13197e81">Things to Consider</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d13197e75 ">A client of ours moved to a country where we’re not licensed to do business. So he
            wants us to purge his data.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d13197e78 ">Delete or undelete prospects</td>

          <td data-label="Things to Consider" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d13197e81 ">
            <p>Archive the prospect in the recycle bin, and then permanently delete the prospect.</p>
            <p style="margin-bottom:0;">To remove a prospect’s data from Einstein for Account Engagement, delete the prospect
              record. Deleting the record in Account Engagement triggers a sync and deletes the associated
              data in Einstein for Account Engagement.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d13197e75 ">My customer decided to do business with our competitor. She asked that we delete her
            personal data.</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d13197e75 ">My customer died. The company he worked for requested that we remove him from our
            systems.</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d13197e75 ">A prospect of mine doesn’t want us to store her email address and phone number.</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d13197e75 ">A prospect in California wants their consumer data deleted. How do I delete their data
            from a contact in Einstein for Account Engagement?</td>

        </tr>
        <tr class="">
          <td data-label="Common Customer Request" class="slds-cell-wrap" style="vertical-align:top;" headers="d13197e75 ">A sales rep with my firm no longer works with us. She wants us to remove all her
            personal information.</td>

          <td data-label="Actions to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d13197e78 ">
            <a href="https://help.salesforce.com/s/articleView?id=mktg.pardot_users_delete_user.htm&amp;type=5&amp;language=en_US" target="_blank">Delete a User</a>
          </td>

          <td data-label="Things to Consider" class="slds-cell-wrap" style="vertical-align:top;" headers="d13197e81 ">Delete the user.</td>

        </tr>
      </tbody>
    </table>
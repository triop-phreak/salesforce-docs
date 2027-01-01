---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a86d89fd45b195d2ff203ad8c7e7da9b4524355519d16ba00722b5ea6e76bb1
title: How User Merge Fields Populate in Account Engagement Emails
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_user_merge_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_user_merge_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 715ee538c76705a7466e58403c5ba518601d44c96952d2f64ccfabd0c7d07d41
description: When sending an email, the way your user Handlebars Merge Language (HML) fields populate depends on a few factors. Is the recipient assigned to a user? Is the email sent from a user or from a general name and address? When choosing a From address sender, the email send logic cascades to the next specified sender.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# How User Merge Fields Populate in Account Engagement Emails

When sending an email, the way your user Handlebars Merge Language (HML) fields populate depends on a few factors. Is the recipient assigned to a user? Is the email sent from a user or from a general name and address? When choosing a From address sender, the email send logic cascades to the next specified sender.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If you’re using legacy variable tags, they populate in emails the same way that HML merge fields do.

User merge fields populate in an email based on these settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106527e71">Sender Setting</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d106527e74">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Sender Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d106527e71 ">Sender is Prospect CRM User Custom Field</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d106527e74 ">
              <ul>
                <li>Name and email populate from the value stored in the Prospect CRM User custom
                  field.</li>

                <li>Other user fields populate from the Prospect CRM User’s record.</li>

                <li>If the prospect has no value for the Prospect CRM User field, the email
                  appears to come from the account owner. If there’s no account owner, the email
                  appears to come from the prospect’s lead or contact owner in the CRM.</li>

                <li>If the prospect has no assigned user, the From Sender is the selected general
                  user or specific user.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sender Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d106527e71 ">Sender is Account Owner</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d106527e74 ">
              <ul>
                <li>Name and email populate from the prospect’s assigned user.</li>

                <li>Other user fields populate from the prospect’s assigned user’s record.</li>

                <li>If the prospect has no assigned user, the From Sender is the selected general
                  user or specific user.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sender Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d106527e71 ">Sender is Specific User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d106527e74 ">
              <ul>
                <li>Name and email populate from the selected user’s record.</li>

                <li>Other user fields populate from the selected user’s record.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sender Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d106527e71 ">Sender is General User</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d106527e74 ">
              <ul>
                <li>Name and email populate from the specified information.</li>

                <li>Other user fields are replaced with blank values.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Sender Setting" class="slds-cell-wrap" style="vertical-align:top;" headers="d106527e71 ">Sending <span>Account Engagement</span> Email in Salesforce</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d106527e74 ">
              <ul>
                <li>Name and email populate from the connected <span>Account Engagement</span> user.</li>

                <li>Other user fields populate from the connected <span>Account Engagement</span> user’s
                  record, even if the user is different from the lead or contact owner.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>
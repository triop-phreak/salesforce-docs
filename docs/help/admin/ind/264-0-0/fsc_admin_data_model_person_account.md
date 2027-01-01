---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e21efb406a2be1e735cb56bce6e367727d3e52cf17b506ce45a5f194723c0f79
title: Person Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_model_person_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_person_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f741ddf847e744b31e6a2572d710092b76fbe8a09bf7a842eb6377e384d2da91
description: Person accounts store information about a person by combining certain account and contact fields into a single object experience. To end users, a person account record appears and functions as a single record.
products:
  - Financial Services
release: "264"
---
# Person Accounts

Person accounts store information about a person by combining certain account and contact fields into a single object experience. To end users, a person account record appears and functions as a single record.

Person accounts use the standard Account object to hold all of the details about a person. The Account object has been extended with custom fields, record types, and more.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d286376e41">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d286376e44">Standard or Custom</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d286376e47">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d286376e50">Record Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d286376e41 ">Account</td>

            <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d286376e44 ">Standard</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d286376e47 ">
              <ul>
                <li>Represents all aspects of the person. Data includes personhood details, such
                  as birth date or tax ID number, and dealings with your organization, such as
                  review frequency or service tier</li>

                <li>Related to opportunities, cases, and other Salesforce transactions as well as
                  events, tasks, calls, and other Salesforce communications</li>

              </ul>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d286376e50 ">
              <p style="margin-bottom:0;">Person account</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Use the Person account record type when a client is a person. Use the Institutional record type when a client is a business or an institution.
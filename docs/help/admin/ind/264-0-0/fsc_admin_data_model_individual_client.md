---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3653abad602d790c143fbdc867d4863dbd2a694802c737dcfcdbd88eec9d0ee
title: The Individual Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_data_model_individual_client.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_data_model_individual_client.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b01a7451ca4687f28c19caa55b88bd5ccae63c7da23447e63a47c52bfa5451a2
description: The individual model uses a combination of the standard Account and Contact objects, coupled in a unified object view of a person. The standard objects have been extended with custom fields, record types, and more.
products:
  - Financial Services
release: "264"
---
# The Individual Model

The individual model uses a combination of the standard Account and Contact objects, coupled in a unified object view of a person. The standard objects have been extended with custom fields, record types, and more.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Salesforce supports the individual model for FSC orgs with existing individual model implementations only. For legacy information about how to set up the individual model, see the Individual Model Setup in Financial Services Cloud section of the Spring '21 (API version 51.0) Financial Services Cloud Administrator Guide.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110595e50">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110595e53">Standard or Custom</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110595e56">Purpose</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d110595e59">Record Types</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d110595e50 ">Account</td>

            <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d110595e53 ">Standard</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d110595e56 ">
              <ul>
                <li>Represents aspects of the person that pertain to dealings with your
                  organization, such as review frequency or service tier</li>

                <li>Related to opportunities, cases, and other Salesforce transactions</li>

              </ul>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d110595e59 ">Individual</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d110595e50 ">Contact</td>

            <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d110595e53 ">Standard</td>

            <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d110595e56 ">
              <ul>
                <li>Represents aspects of the person that pertain to personhood regardless of the
                  person’s relationship with your organization, such as birth date or tax ID
                  number</li>

                <li>Related to events, tasks, calls, and other Salesforce communications</li>

              </ul>
            </td>

            <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d110595e59 ">Individual</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Use the Individual record type when a client is a person. Use the Business record type when a client is a business or an institution.

When you create an individual record, Salesforce creates an account record and a contact record. The account item then records the contact item ID in the Primary Contact field to record the relationship between the two records. In addition, an Individual ID is added to Account and Contact, which enables you to reference the person with a single ID.

Usually, with the unified object view, individual records appear in Salesforce as a person, not as separate account and contact records. But not always. The structure under the hood sometimes surfaces in an account-only context or a contact-only context, such as in list views of accounts or contacts. In global search results, it can appear as though one individual record is a duplicate account and contact. Keep this structure in mind as you help your users get accustomed to working in Financial Services Cloud.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Make sure that no required fields are on the Contact object. To add required fields in the individual model, create the fields on the Account object.
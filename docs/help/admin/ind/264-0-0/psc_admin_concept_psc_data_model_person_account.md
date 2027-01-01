---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d170a4951dd1e5b5d1ba86ba43ed03f2dde119d170b1c2731426723941f87fe
title: Person Accounts in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_concept_psc_data_model_person_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_psc_data_model_person_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cede2551af3c5d6a8c101ced7c42b0885168184ad066fe0f61013cf5372b1bac
description: Use person accounts to represent constituents who apply for licenses, permits, programs, benefits, grants, and services.
products:
  - Public Sector
release: "264"
---
# Person Accounts in Public Sector

Use person accounts to represent constituents who apply for licenses, permits, programs, benefits, grants, and services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Person accounts store information about individuals by combining some fields from the Account and Contact objects into one record. This single record provides a customizable and simplified user experience for working with data about constituents. Person accounts provide some specific benefits, such as duplicate management and single-step sharing. Use the Person Account record type to represent constituents who are individual people, and business accounts to represent businesses. You can also associate individuals with multiple businesses using Account Contact Relation. The person account model uses the standard Account object to hold the details about a person.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10351e68">Object</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10351e71">Standard or Custom</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10351e74">Purpose</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d10351e77">Record Types</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d10351e68 ">Account</td>

          <td data-label="Standard or Custom" class="slds-cell-wrap" style="vertical-align:top;" headers="d10351e71 ">Standard</td>

          <td data-label="Purpose" class="slds-cell-wrap" style="vertical-align:top;" headers="d10351e74 ">
            <ul>
              <li>Represents all aspects of the person. Data includes personhood details, such as birth
                date or tax ID number, and dealings with your organization, such as review frequency or
                service tier</li>

              <li>Related to cases, individual applications, public complaints</li>

            </ul>
          </td>

          <td data-label="Record Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d10351e77 ">Person account</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Set Up Contacts to Multiple Accounts](https://help.salesforce.com/s/articleView?id=sales.shared_contacts_set_up.htm&type=5&language=en_US)
- [Set Up Person Accounts in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_task_admin_configure_person_acct.htm&release=264.0.0&type=5 "To store information about constituents from the Account and Contact objects as Person Accounts, enable Person Accounts in Setup.")
- [Change Business Account to Person Accounts](https://help.salesforce.com/s/articleView?id=000384892&language=en_US)
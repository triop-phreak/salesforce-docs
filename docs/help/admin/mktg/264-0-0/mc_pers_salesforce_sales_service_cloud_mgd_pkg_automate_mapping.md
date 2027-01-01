---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73187498c4774b998dbee053a9cf49f790a159648ee7ee489b31efc36703df8e
title: Mapping Values From Sales and Service Cloud to Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_salesforce_sales_service_cloud_mgd_pkg_automate_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_salesforce_sales_service_cloud_mgd_pkg_automate_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ca16bf8981d0d8307021dd1ce822d837ce1d23e8159516f82a681c286ce5067
description: Using the Personalization action element, you select a dataset to send Sales and Service Cloud data to. You can then map data from Sales and Service Cloud to identities, user attributes, and profiles to attributes or profile object types in the Personalization dataset.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Mapping Values From Sales and Service Cloud to Personalization

Using the Personalization action element, you select a dataset to send Sales and Service Cloud data to. You can then map data from Sales and Service Cloud to identities, user attributes, and profiles to attributes or profile object types in the Personalization dataset.

## Defining a Named Individual Profile

Information mapped from Sales or Service Cloud is used to build Named Individual Profiles for users. When mapping identities, user attributes, or profile objects, keep the following in mind:

- Identities are values that uniquely identify users, like individual IDs, phone numbers, or email addresses.
- User Attributes are values that identify users, like names, birth dates, or addresses, but they’re not necessarily unique.
- Profile Objects contain related information about individual users. These objects can be things like service cases, opportunities, event attendance, and so on. Unlike User Attributes, users can have multiple profile object records. For example, a user can have several service cases, multiple opportunities at various stages, and attend various events. You can also associate up to 10 attributes with each profile object to provide more detail about them. For example, you can add a Status attribute to enhance information about a Service Case profile object. To learn more, see [User Profile Objects](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_user_profile_object.htm&release=264.0.0&type=5 "Gain a deeper understanding of your users by creating user profile objects.").

## Mapping Values and Attributes

Each mapping that you create in the Personalization action element for Identities, User Attributes, and Profile Objects requires both a **Value** and an **Attribute**.

- **Value**—Data sourced from Sales or Service Cloud and sent to Personalization when the flow is triggered. You can use several methods to define values:<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12245e76">Method</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12245e78">Source</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d12245e80">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e76 ">Record</td>
                <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e78 ">Records can come from several different sources, like Get Record elements, actions
                  outputs, variables, and so on.</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e80 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_record_variable_example.png" alt="Screen capture showing the Case record variable from the ID value field"></span></td>
              </tr>
              <tr class="">
                <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e76 ">Variable</td>
                <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e78 ">You can define variables in Assignment elements within the Flow.</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e80 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/mc_personalization/images/mc_pers_assignment_variable_example.png" alt="Screen capture showing Assignment element variable options from the ID value field"></span></td>
              </tr>
              <tr class="">
                <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e76 ">API name</td>
                <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e78 ">You can manually enter API names.</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e80 ">Typing <kbd>{!$Record.Id}</kbd> resolves to the global record Contact ID
                  variable.</td>
              </tr>
              <tr class="">
                <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e76 ">Literal value</td>
                <td data-label="Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e78 ">Literal values are constants that you manually enter.</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d12245e80 ">
                  <p>Some examples include:</p>
                  <ul>
                    <li>Zip codes</li>
                    <li>Addresses</li>
                    <li>Names</li>
                    <li>Dates</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
- **Attribute**—The Marketing Cloud Personalization target that you want to send **Value** data. In other words, you send **Value** data from the Sales or Service Cloud you select to a Personalization **Attribute** that you specify. You can view any attribute sources or definitions for Identities, User Attributes, and Profile Objects in the Marketing Cloud Personalization Application.
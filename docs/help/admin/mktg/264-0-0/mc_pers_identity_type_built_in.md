---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4a3830c497365adf10ffb808d7a95d884cff36b8f5a72156c8eb99ca05c86136
title: Built-In Identity Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_identity_type_built_in.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_identity_type_built_in.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f8117e58b6b355aee083e76a9519348e18b4532130680ea2631678bda0ce78f
description: Identity types are specific identifiers that determine how Personalization processes web events, API events, and channel events to identify users from various sources. Personalization includes several built-in identity types, such as email address and customer ID. The built-in identity types don’t require configuration other than setting up event capture mechanisms, such as the sitemap or ETL jobs.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Built-In Identity Types

Identity types are specific identifiers that determine how Personalization processes web events, API events, and channel events to identify users from various sources. Personalization includes several built-in identity types, such as email address and customer ID. The built-in identity types don’t require configuration other than setting up event capture mechanisms, such as the sitemap or ETL jobs.

Many built-in identity types are available for the identity system to use for identity lookup and merging user profiles. If these identity types don't meet your needs, you can create 3 extra identity types.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note Marketing Cloud was rebranded to Marketing Cloud Engagement. Some features and labels in the apps continue to refer to the old name.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:34.36426116838488%">
          <col style="width:65.63573883161511%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91826e47">Identity Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d91826e50">Settings</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Identity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e47 ">Email Address</td>

            <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e50 ">
              <ul>
                <li>The <strong>Uniqueness</strong> parameter is set to <strong>Identity Namespace</strong>
                  because each email address is unique to an individual in the identity
                  namespace, which is the dataset. All user profiles with the same email
                  address belong to the same individual, so Personalization can merge
                  them.</li>

                <li>The <strong>Case-Sensitive</strong> parameter is set to <strong>False</strong> because
                  email addresses aren’t case-sensitive.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Identity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e47 ">Profile ID</td>

            <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e50 ">
              <ul>
                <li>Profile ID is the identity type that Personalization uses for a
                  unique Unified Customer Profile. All Unified Customer Profiles have an
                  assigned profile ID.</li>

                <li>The <strong>Uniqueness</strong> parameter is set to <strong>Identity Namespace</strong>
                  because each profile ID is unique to an individual in the identity
                  namespace, which is the dataset. </li>

                <li>The <strong>Case-Sensitive</strong> parameter is set to <strong>False</strong> because
                  profile IDs aren't case-sensitive.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Identity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e47 ">Salesforce CRM Lead ID</td>

            <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e50 ">
              <ul>
                <li>The <strong>Uniqueness</strong> parameter is set to <strong>Identity Namespace</strong>
                  because each Salesforce CRM lead ID is unique to an individual in the
                  identity namespace, which is the dataset. All user profiles with the
                  same Salesforce CRM lead ID belong to the same individual, so
                  Personalization can merge them.</li>

                <li>The <strong>Case-Sensitive</strong> parameter is set to <strong>True</strong> because
                  Salesforce CRM lead IDs are case-sensitive.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Identity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e47 ">Salesforce CRM Contact ID</td>

            <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e50 ">
              <ul>
                <li>The <strong>Uniqueness</strong> parameter is set to <strong>Identity Namespace</strong>
                  because each Salesforce CRM contact ID is unique to an individual in
                  the identity namespace, which is the dataset. All user profiles with
                  the same Salesforce CRM contact ID belong to the same individual, so
                  Personalization can merge them.</li>

                <li>The <strong>Case-Sensitive</strong> parameter is set to <strong>True</strong> because
                  Salesforce CRM contact IDs are case-sensitive.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Identity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e47 ">Customer ID</td>

            <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e50 ">
              <ul>
                <li>The <strong>Uniqueness</strong> parameter is set to <strong>Identity Namespace</strong>
                  because a customer ID is unique to an individual in the identity
                  namespace, which is the dataset. All user profiles with the same
                  customer ID belong to the same individual, so Personalization can
                  merge them.</li>

                <li>The <strong>Case-Sensitive</strong> parameter is set to <strong>False</strong> because
                  customer IDs aren’t case-sensitive.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Identity Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e47 ">Salesforce Marketing Cloud Engagement Contact Key</td>

            <td data-label="Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d91826e50 ">
              <ul>
                <li>The <strong>Uniqueness</strong> parameter is set to <strong>Identity Namespace</strong>
                  because each Engagement contact key is unique to an individual in the
                  identity namespace, which is the dataset. All user profiles with the
                  same contact key belong to the same individual, so Personalization can
                  merge them.</li>

                <li>The <strong>Case-Sensitive</strong> parameter is set to <strong>False</strong> because
                  Engagement contact keys aren’t case-sensitive.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The Email Address, Engagement Contact Key, and Customer ID identity types already have corresponding user profile attributes. To use the Salesforce CRM Lead ID and Salesforce CRM Contact ID identity types, follow the steps in [Create a User Profile Attribute](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_user_profile_attributes_create.htm&release=264.0.0&type=5 "User profile attributes can collect data you can use in segmentation, reporting, or with integrated third-party systems. For example, if you create a form in Personalization, you can assign each field to an existing attribute. Depending on the configuration of your dataset, the attributes can either collect the data for reporting, or can write it to a third-party integrated system.") to set up the associated attributes.
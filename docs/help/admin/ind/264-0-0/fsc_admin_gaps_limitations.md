---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d25500e8aa77629d7099250c2e90121e59f4fc862af7c323bea701cf414e46b0
title: Financial Services Cloud Availability and Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_gaps_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_gaps_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5e71a8cf3f4dc8ebbf57399fa662862dcd6059f263578b5f5a5fd9cdd87e9348
description: Financial Services Cloud works differently from other Salesforce features. Learn about the issues to expect as you implement the app and as your users start to work in it.
products:
  - Financial Services
release: "264"
---
# Financial Services Cloud Availability and Limitations

Financial Services Cloud works differently from other Salesforce features. Learn about the issues to expect as you implement the app and as your users start to work in it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important Financial Services Cloud objects such as Financial Account, Financial Account Role, and Assets and Liabilities support up to 70 million records at rest. Data Loader is supported for loads of up to 5 million records. Rollup summary calculations support a load volume of 5 million Financial Account records.

To support or load records above these limits, we recommend you work with a Salesforce partner. Or visit AppExchange for a suitable data load partner product. The number of records you can import depends on your permissions and the type of data you’re importing. You can import as many records as allowed, as long as you don’t exceed the overall data storage limits for your org.

## Supported Browsers

Financial Services Cloud is available in any of the [Supported Browsers for Lightning Experience](https://help.salesforce.com/articleView?id=getstart_browsers_sfx.htm&language=en_US).

## General Sales Cloud and Service Cloud Compatibility

The Financial Services Cloud documentation describes the Sales Cloud and Service Cloud functionality with which the Financial Services Cloud features work. Salesforce makes no representation regarding Financial Services Cloud features functioning with any other Sales Cloud and Service Cloud functionality not expressly stated in the Financial Services Cloud documentation.

## Features Not Supported with Financial Services Cloud

- Accessibility features aren’t incorporated.
- Shared Activities aren’t supported in group rollup summaries.

## General Limitations

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note These limitations apply to person accounts and the individual object model.

- The number of Financial Account records that you can associate with an account record is limited. Exceeding the number of Financial Account records can cause a query row governor limit error.
- When users create or edit group memberships, group rollup summaries are updated, except when a person is made a member of multiple groups. Group rollup summary data is reflected only for the primary group.
- Lead conversion isn’t supported for Group record types, including the Household account record type.
- When multiple currencies setting is enabled, note these limitations:
    - Financial Services Cloud packaged components don’t display record-specific multiple currency settings. Only the user-specific currency settings are displayed. The Currency Iso Code field doesn’t change currency symbols in packaged components.
    - Advanced currency management isn’t available.
    - The Currency Iso Code field must be included on page layouts that have a currency field.
    - When filtering by currency values in reports or list views, users must specify a currency ISO code, such as USD or GBP, before the value. For example, GBP100000. The ISO code must be one of your org’s active currencies.
    - When Multiple Currencies and Rollup By Lookup are both turned on in an org, the currency summary fields on the Account record are reset to the default org currency.
        - To accurately calculate the total financial account value of an Account record, user currency and account currency must match the org default currency.
        - To show commas and symbols correctly on the Financial Account Summary component, a user’s locale in Locale Settings and the user’s currency must match.
- Localization in Danish, Dutch, French, German, Italian, Japanese, Portuguese (Brazil), Swedish, Hebrew, and Spanish are provided, with the following exceptions.
    - The names of the packaged Advisor, Personal Banker, Relationship Manager, and Client Associate profiles are in English.
    - Financial Services Cloud custom tab labels on the individual and group profile pages are in English. To change tab labels on the profile pages, edit the labels from a custom client record page in the Lightning App Builder.
- Events that are set to repeat by using the IsRecurrence2 field on the event record are excluded from Financial Services Cloud group record rollups. As a result, even if group rollup is enabled and rollups for events or activities is enabled, the FinServ\_\_Household\_\_c field value on these events isn’t set by rollup. Also these repeat events aren’t included in component record lists such as the Household (Account) Activities related list.
- Activity rollup fields to a group aren’t supported when **Allow Users to Relate Multiple Contacts to Tasks and Events** is enabled.
- Rollup summary fields aren't available in a Partial Copy sandbox. To use roll-up summary fields in a Partial Copy sandbox, create a Full sandbox or install the Financial Services Cloud managed package in a Partial Copy sandbox.
- When you create a CCR or AAR record using the external ID, Salesforce creates an inverse CCR or AAR record and appends "\_inverse" to the inverse record’s external id. External IDs can be a maximum of 56 characters.
- If you deactivate an Account Contact Relationship between a business and an individual, you can’t create an Account Contact Relationship between them. Instead, reactivate the original Account Contact Relationship.
- Financial Services Cloud installation isn’t supported on an org with a previously installed version of the Wealth Management app.
- Financial Services Cloud custom components aren’t fully supported in the Salesforce mobile app.
- The flows in Financial Services Cloud are available only in English.
- Each Financial Account must have at least one active Financial Account Role of the type Primary Owner, or data loading errors can occur.
- Duplicate Management isn’t fully supported. Detection and prevention are supported; record merge isn’t supported.
- The UI components in Financial Services Cloud managed package are built with Aura and don't fully support Lightning features like Dynamic Forms. We recommend that you use the standard UI components whenever possible for optimal functionality. For example, Relationship Map is built with Aura and Actionable Relationship Center is a standard UI component.
- Review the [Requirements to Populate the Financial Services Cloud Managed Package Birthday Card Component.](https://help.salesforce.com/s/articleView?id=000594753&type=1&language=en_US)
- When you delete the criteria for Record Association Builder, the system also purges any related branch unit records. The purging happens because the association criteria act as a foreign key on the Branch Unit Related Record object, triggering a cascade deletion of branch unit related records when the criteria are removed.

## Person Account for Financial Services Cloud Limitations

- The Create Individual - Financial Services Cloud component (the Client Profile Builder) isn’t supported.
- Person accounts are displayed as contacts in the Salesforce Inbox sidebar.
- Creating a client record via Salesforce Inbox isn’t supported.

## Individual Data Model Limitations

- To follow an individual, make sure that you explicitly follow the individual's account and contact records. To follow both account and contact records automatically, contact your Salesforce representative.
- In Financial Services Cloud, the unified object view of an individual relies on the Contact redirect. In the Retail Banking Console, this redirect might be disabled in your org.
- When you create an individual account, the name fields on Account and Contact are synchronized. Financial Services Cloud account names don't include salutations, middle names, or suffixes. For example, Dr. John Michael Smith Jr. appears as John Smith.
- Access to individual and group profiles on the Salesforce mobile app isn’t fully supported. For more information, see [Modify the Mobile Navigation Menu](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_modify_s1_nav.htm&type=5&language=en_US).
- Deleting an individual via Salesforce Inbox isn’t supported.
- Creating a client record via Salesforce Inbox isn’t supported.
- [Considerations for Converting Leads in Financial Services Cloud](https://help.salesforce.com/s/articleView?language=en_US&id=000384083&type=1).

## Client Segmentation App Limitations

A CRM Analytics Growth, CRM Analytics Plus, or CRM Analytics for Financial Services license is required to access full CRM Analytics capabilities.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Client Segmentation App Limitations">
        <caption>Client Segmentation App Limitations</caption>
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310708e341">Capability</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310708e344">CRM Analytics Growth or Plus; CRM Analytics for Financial Services</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310708e347">Client Segmentation App</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Data sources</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">Salesforce and external data</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">Salesforce data</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Object support</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">Standard and custom objects</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">Standard and custom objects</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Data volume</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">
              <ul>
                <li>CRM Analytics Plus: 10 billion rows</li>

                <li>CRM Analytics Growth: 100 million rows</li>

              </ul>
            </td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">10 million rows</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Customize existing dashboards?</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">Yes</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Create dashboards?</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">Yes</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Customize existing datasets?</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">Yes</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Create datasets?</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">Yes</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Create custom CRM Analytics apps?</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">Yes</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Supports Einstein Discovery and Experience Cloud integration?</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">Yes</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Supports bulk actions and APEX steps?</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">Yes</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Supports Sales Cloud Einstein AI?</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">No</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e341 ">Supports Salesforce Inbox?</td>

            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e344 ">No</td>

            <td data-label="Client Segmentation App" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e347 ">No</td>

          </tr>
        </tbody>
      </table>

CRM Analytics for Financial Services gives you the same access to CRM Analytics capabilities as the CRM Analytics Growth and Plus licenses. Consult this chart to see any limitations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="CRM Analytics for Financial Services Limitations">
        <caption>CRM Analytics for Financial Services Limitations</caption>
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310708e523">Capability</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d310708e525">CRM Analytics Growth or Plus; CRM Analytics for Financial Services</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Data sources</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">Salesforce and external data</td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Object support</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">Standard and custom objects</td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Data volume</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">
              <ul>
                <li>CRM Analytics Plus: 10 billion rows</li>
                <li>CRM Analytics Growth: 100 million rows</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Customize existing dashboards?</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">Yes</td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Create dashboards?</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">Yes</td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Customize existing datasets?</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">Yes</td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Create datasets?</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">Yes</td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Create custom CRM Analytics apps?</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">Yes</td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Supports Einstein Discovery and Experience Cloud integration?</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">Yes</td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Supports bulk actions and APEX steps?</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">Yes</td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Supports Sales Cloud Einstein AI?</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">No</td>
          </tr>
          <tr class="">
            <td data-label="Capability" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e523 ">Supports Salesforce Inbox?</td>
            <td data-label="CRM Analytics Growth or Plus; CRM Analytics for Financial Services" class="slds-cell-wrap" style="vertical-align:top;" headers="d310708e525 ">No</td>
          </tr>
        </tbody>
      </table>

## Experience Cloud Site Limitations

- Partner Community, Customer Community Plus (CCP), or Customer Community licenses are required. Experience Cloud license restrictions and limitations apply.
- For advanced sharing, such as sharing financial account records across multiple owners, Partner Community or CCP licenses are required.
- Manual provisioning must be completed in Salesforce Classic.
- In Financial Services Cloud, if the org enforces private sharing on accounts and contacts, guest self-registration fails when the account owner is changed.
- Other provisioning methods aren’t supported.
- Financial Services Cloud components aren’t compatible with Lightning Out.
- Task queues aren’t supported in Experience Builder pages.
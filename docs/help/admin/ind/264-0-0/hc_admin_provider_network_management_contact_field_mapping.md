---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77a372e7e2ebec709018b06df13a5352920e60fcb222973600ca25fad29b82eb
title: Contact
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_contact_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_contact_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1814a8fa9897033e89f2e99b6679b77b87c5aee72efd00cabdc5e260cbe78f28
description: Represents a contact, which is a person associated with an account.
products:
  - Health
release: "264"
---
# Contact

Represents a contact, which is a person associated with an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important The fields that capture status are mandatory. Mark the fields that are named isActive as **Yes** or **No** to indicate the status.

 
| **Canonical FIELD NAME** | **Equivalent PNM Data Model Field Name** |
| --- | --- |
| AssistantName | AssistantName |
| AssistantPhoneNumber | AssistantPhone |
| ProviderDateOfBirth | Birthdate |
| ProviderDepartment | Department |
| ProviderDescription | Description |
| ProviderEmail | Email |
| ProviderFax | Fax |
| ProviderFirstName | FirstName |
| ProviderGender | GenderIdentity |
| ProviderHomeContact | HomePhone |
| ProviderStatus | IsActive |
| ProviderLastName | LastName |
| ProviderMailingCity | MailingCity |
| ProviderMailingCountry | MailingCountry |
| ProviderMailingCountryCode | MailingCountryCode |
| ProviderMailingPostalCode | MailingPostalCode |
| ProviderMailingState | MailingState |
| ProviderMailingStateCode | MailingStateCode |
| ProviderMailingStreet | MailingStreet |
| ProviderMiddleName | MiddleName |
| ProviderContact | MobilePhone |
| ProviderFirstName | Name |
| ProviderAlternateCity | OtherCity |
| ProviderAlternateCountry | OtherCountry |
| ProviderAlternateCountryCode | OtherCountryCode |
| ProviderAlternatePostalCode | OtherPostalCode |
| ProviderAlternateState | OtherState |
| ProviderAlternateStateCode | OtherStateCode |
| ProviderAlternateStreet | OtherStreet |
| ProviderAlternateContact | OtherPhone |
| ProviderSalutation | Salutation |
| Providersufix | ProviderSuffix |
| ProviderTitle | Title |
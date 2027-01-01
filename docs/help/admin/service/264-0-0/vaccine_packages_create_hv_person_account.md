---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bf9122b90127d72d51331bea9880f8ba6de9e4e0d3872f7a402beb7964a229c4
title: Create a Health Verification Record Type on the Person Account Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_packages_create_hv_person_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_packages_create_hv_person_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34c16e7b2566260a37fb372d5b76917c6fc85c4c0d7ae7ef71142375c8f1c68a
description: Optionally, you can create a record type specifically for health verifications on the Person Account object.
products:
  - Salesforce Platform
release: "264"
---
# Create a Health Verification Record Type on the Person Account Object

Optionally, you can create a record type specifically for health verifications on the Person Account object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6027e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6027e60 ">To install a package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6027e60 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

The default value for the Person Account Record type is `PersonAccount`.

To create a record type specifically for health verifications on the Person Account object, complete these steps.

1. Create a Person Account Record Type specific to health verifications on the Person Account object.
    
    For instructions, see [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US).
2. Go to Custom Setting and select **Health Verification Person Account Pref**.
3. In Custom Setting Definition Detail, click **Manage** and edit the field value for `Health_Verification_Person_Acct_Pref__c.RecordTypeName__c` to the new record type.
    
    Any Health Verification record created thereafter is associated with the new record type.

#### See Also

- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US)
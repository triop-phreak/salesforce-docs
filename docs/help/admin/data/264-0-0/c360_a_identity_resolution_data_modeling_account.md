---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a9888f948f0ea3784c03960e638c58dcd0f2f7a9b18cab13d0f306d1d3955c9
title: Account Object Data Modeling Requirements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_data_modeling_account.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_data_modeling_account.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80bd55b29c156bba261db8389abdbed7f1a24d96c9e7bde8d88390c662f55494
description: Map the following fields during data modeling to prepare data about your accounts for the identity resolution process.
products:
  - Data 360
release: "264"
---
# Account Object Data Modeling Requirements

Map the following fields during data modeling to prepare data about your accounts for the identity resolution process.

## Required Mappings and Relationships

Required relationships for Contact Point Email, Contact Point Phone, Contact Point Address, and Party Identifier objects are always Many:1 relationships in the data model because many contact points can belong to one account.

Required relationships for the Account object are always 1:Many relationships in the data model because one account can have multiple contact points.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66271e54">Object Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66271e57">Object API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66271e60">Field Labels</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66271e63">Field API Names</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d66271e66">Required Mapping</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e54 ">Account </td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e57 ">ssot__Account__dlm</td>

            <td data-label="Field Labels" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e60 ">
              <ol>
                <li>Account Id (primary key)</li>

                <li>Account Name</li>

              </ol>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e63 ">
              <ol>
                <li>ssot__Id__c</li>

                <li>ssot__Name__c</li>

              </ol>
            </td>

            <td data-label="Required Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e66 ">
              <ol>
                <li> Account.ID → ContactPointAddress.Party</li>

                <li> Account.ID → ContactPointApp.Party</li>

                <li> Account.ID → ContactPointEmail.Party</li>

                <li> Account.ID → ContactPointPhone.Party</li>

                <li> Account.ID → PartyIdentificationId.Party</li>

              </ol>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e54 ">Contact Point Address</td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e57 ">ssot__ContactPointAddress__dlm</td>

            <td data-label="Field Labels" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e60 ">
              <ol>
                <li>Contact Point Address Id (primary key)</li>

                <li>Address Line 1</li>

                <li>City</li>

                <li>Party</li>

                <li>Postal Code</li>

                <li>State Province</li>

              </ol>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e63 ">
              <ol>
                <li>ssot__Id__c</li>

                <li>ssot__AddressLine1__c</li>

                <li>ssot__CityId__c</li>

                <li>ssot__PartyId__c</li>

                <li>ssot__PostalCodeId__c</li>

                <li>ssot__StateProvinceId__c</li>

              </ol>
            </td>

            <td data-label="Required Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e66 ">ContactPointAddress.Party → Account.ID</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e54 ">Contact Point App </td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e57 ">ssot__ContactPointApp__dlm</td>

            <td data-label="Field Labels" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e60 ">
              <ol>
                <li>Contact Point App Id (primary key)</li>

              </ol>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e63 ">
              <ol>
                <li>ssot__Id__c</li>

              </ol>
            </td>

            <td data-label="Required Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e66 ">ContactPointApp.Party → Account.ID</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e54 "> Contact Point Email</td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e57 ">ssot__ContactPointEmail__dlm</td>

            <td data-label="Field Labels" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e60 ">
              <ol>
                <li>Contact Point Email Id (primary key)</li>

                <li>Party</li>

                <li>Email Address</li>

              </ol>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e63 ">
              <ol>
                <li>ssot__Id__c</li>

                <li>ssot__PartyId__c</li>

                <li>ssot__EmailAddress__c</li>

              </ol>
            </td>

            <td data-label="Required Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e66 ">ContactPointEmail.Party → Account.ID</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e54 ">Contact Point Phone</td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e57 ">ssot__ContactPointPhone__dlm</td>

            <td data-label="Field Labels" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e60 ">
              <ol>
                <li>Contact Point Phone Id (primary key)</li>

                <li>Formatted E164 Phone Number</li>

                <li>Party</li>

              </ol>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e63 ">
              <ol>
                <li>ssot__Id__c</li>

                <li>ssot__FormattedE164PhoneNumber__c</li>

                <li>ssot__PartyId__c</li>

              </ol>
            </td>

            <td data-label="Required Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e66 ">ContactPointPhone.Party → Account.ID</td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e54 ">Party Identification</td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e57 ">ssot__PartyIdentification__dlm</td>

            <td data-label="Field Labels" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e60 ">
              <ol>
                <li>Party Identification Id (primary key)</li>

                <li>Identification Name</li>

                <li>Identification Number</li>

                <li>Party</li>

                <li>Party Identification Type</li>

              </ol>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e63 ">
              <ol>
                <li>ssot__Id__c</li>

                <li>ssot__Name__c</li>

                <li>ssot__IdentificationNumber__c</li>

                <li>ssot__PartyId__c</li>

                <li>ssot__PartyIdentificationTypeId__c</li>

              </ol>
            </td>

            <td data-label="Required Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d66271e66 ">PartyIdentificationId.Party → Account.ID</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce Help_: Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&release=264.0.0&type=5 "Data ingested by all data streams is written to data lake objects (DLOs). After creating your data streams, you must associate your DLOs to data model objects (DMOs). Only mapped fields and objects with relationships can be used for Segmentation and Activation.")
- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")
- [_Salesforce Help_: Connect Data](https://help.salesforce.com/s/articleView?id=data.c360_a_connectors.htm&release=264.0.0&type=5 "Data sources are ingested into or connected to Data 360 in different ways with specific requirements and steps that an admin configures before creating a data stream.")
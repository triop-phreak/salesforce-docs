---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0de103b4b0279162f9e51513cf6f11ab888318d70ea2c7b729971ed8e5764091
title: Unified Link Objects and Relationships to Unified Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_identity_resolution_data_modeling_unified_and_link_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_data_modeling_unified_and_link_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4320de0eb71528d3db71cc3fc40c319ec5b8f59918870f66aa4174a413a7a8d4
description: Identity resolution creates the following link tables as a bridge between source objects and unified profile objects.
products:
  - Data 360
release: "264"
---
# Unified Link Objects and Relationships to Unified Objects

Identity resolution creates the following link tables as a bridge between source objects and unified profile objects.

The unified objects and link objects created by your ruleset are based on your data mappings. These objects automatically have a 1:1 relationship. If any of your data sources have key qualifier fields added, these additional fields are visible on all Unified Link Account, Unified Link Individual, and Unified Link Contact Point objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220605e48">Object Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220605e51">Object API Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220605e54">Fields</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220605e57">Field API Names</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e48 ">Unified Link Individual </td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e51 ">IndividualIdentityLink__dlm</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e54 ">
              <ul>
                <li>CreatedDate</li>

                <li>Data Source </li>

                <li>Data Source Object</li>

                <li>Individual Id</li>

                <li>Internal Organization Id</li>

                <li>Unified Individual Id</li>

              </ul>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e57 ">
              <ul>
                <li>CreatedDate__c</li>

                <li>ssot__DataSourceId__c</li>

                <li>ssot__DataSourceObjectId__c</li>

                <li>SourceRecordId__c</li>

                <li>ssot__InternalOrganizationId__c</li>

                <li>UnifiedRecordId__c </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e48 ">Unified Link Account</td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e51 ">UnifiedLinkssotAccount__dlm</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e54 ">
              <ul>
                <li>Account Id</li>

                <li>CreatedDate</li>

                <li>Data Source</li>

                <li>Data Source Object</li>

                <li>Internal Organization Id</li>

                <li>Unified Account Id</li>

              </ul>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e57 ">
              <ul>
                <li>SourceRecordId__c</li>

                <li>CreatedDate__c</li>

                <li>ssot__DataSourceId__c</li>

                <li>ssot__DataSourceObjectId__c</li>

                <li>ssot__InternalOrganizationId__c</li>

                <li>UnifiedRecordId__c </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e48 ">Unified Link Contact Point Address</td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e51 ">ContactPointAddressIdentityLink__dlm</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e54 ">
              <ul>
                <li>Contact Point Address Id</li>

                <li>CreatedDate</li>

                <li>Data Source </li>

                <li>Data Source Object</li>

                <li>InternalOrganizationId</li>

                <li>Unified Contact Point Address Id </li>

              </ul>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e57 ">
              <ul>
                <li>SourceRecordId__c</li>

                <li>CreatedDate__c</li>

                <li>ssot__DataSourceId__c</li>

                <li>ssot__DataSourceObjectId__c</li>

                <li>ssot__InternalOrganizationId__c</li>

                <li>UnifiedRecordId__c </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e48 ">Unified Link Contact Point App </td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e51 ">ContactPointAppIdentityLink__dlm</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e54 ">
              <ul>
                <li>Contact Point App Id</li>

                <li>CreatedDate</li>

                <li>Data Source </li>

                <li>Data Source Object</li>

                <li>InternalOrganizationId</li>

                <li>Unified Contact Point App Id </li>

              </ul>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e57 ">
              <ul>
                <li>SourceRecordId__c</li>

                <li>CreatedDate__c</li>

                <li>ssot__DataSourceId__c</li>

                <li>ssot__DataSourceObjectId__c</li>

                <li>ssot__InternalOrganizationId__c</li>

                <li>UnifiedRecordId__c </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e48 ">Unified Link Contact Point Email</td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e51 ">ContactPointEmailIdentityLink__dlm</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e54 ">
              <ul>
                <li>Contact Point Email Id</li>

                <li>CreatedDate</li>

                <li>Data Source </li>

                <li>Data Source Object</li>

                <li>InternalOrganizationId</li>

                <li>Unified Contact Point Email Id </li>

              </ul>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e57 ">
              <ul>
                <li>SourceRecordId__c</li>

                <li>CreatedDate__c</li>

                <li>ssot__DataSourceId__c</li>

                <li>ssot__DataSourceObjectId__c</li>

                <li>ssot__InternalOrganizationId__c</li>

                <li>UnifiedRecordId__c </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e48 ">Unified Link Contact Point Phone</td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e51 ">ContactPointPhoneIdentityLink__dlm</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e54 ">
              <ul>
                <li>Contact Point Phone Id</li>

                <li>CreatedDate</li>

                <li>Data Source </li>

                <li>Data Source Object</li>

                <li>InternalOrganizationId</li>

                <li>Unified Contact Point Phone Id </li>

              </ul>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e57 ">
              <ul>
                <li>SourceRecordId__c</li>

                <li>CreatedDate__c</li>

                <li>ssot__DataSourceId__c</li>

                <li>ssot__DataSourceObjectId__c</li>

                <li>ssot__InternalOrganizationId__c</li>

                <li>UnifiedRecordId__c </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e48 ">Unified Link Party Identification</td>

            <td data-label="Object API Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e51 ">PartyIdentificationIdentityLink__dlm</td>

            <td data-label="Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e54 ">
              <ul>
                <li>CreatedDate</li>

                <li>Data Source </li>

                <li>Data Source Object</li>

                <li>InternalOrganizationId</li>

                <li>Party Identification Id</li>

                <li>Unified Party Identification Id </li>

              </ul>
            </td>

            <td data-label="Field API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e57 ">
              <ul>
                <li>CreatedDate__c</li>

                <li>ssot__DataSourceId__c</li>

                <li>ssot__DataSourceObjectId__c</li>

                <li>SourceRecordId__c</li>

                <li>ssot__InternalOrganizationId__c</li>

                <li>UnifiedRecordId__c </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Unified Objects and Unified Link Objects with Multiple Rulesets

When a ruleset ID is used, the ruleset ID is appended to the names and API names of objects created during identity resolution.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

These are the object names and API names for two sample rulesets based on the Individual entity.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:24.509803921568626%">
              <col style="width:25.49019607843137%">
              <col style="width:25%">
              <col style="width:25%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220605e513">Ruleset ID</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220605e516">Object Type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220605e519">Object Names</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d220605e522">Object API Names</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Ruleset ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e513 ">Blank (No Ruleset ID)</td>

                <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e516 ">Unified </td>

                <td data-label="Object Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e519 ">
                  <ul>
                    <li>Unified Individual</li>

                    <li>Unified Contact Point Address</li>

                    <li>Unified Contact Point App</li>

                    <li>Unified Contact Point Email</li>

                    <li>Unified Contact Point Phone</li>

                    <li>Unified Party Identification</li>

                  </ul>
                </td>

                <td data-label="Object API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e522 ">
                  <ul>
                    <li>UnifiedIndividual__dlm</li>

                    <li>UnifiedContactPointAddress__dlm</li>

                    <li>UnifiedContactPointApp__dlm</li>

                    <li>UnifiedContactPointEmail__dlm</li>

                    <li>UnifiedContactPointPhone__dlm</li>

                    <li>UnifiedPartyIdentification__dlm</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Ruleset ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e513 ">Blank (No Ruleset ID)</td>

                <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e516 ">Link</td>

                <td data-label="Object Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e519 ">
                  <ul>
                    <li>Unified Link Individual</li>

                    <li>Unified Link Contact Point Address</li>

                    <li>Unified Link Contact Point App</li>

                    <li>Unified Link Contact Point Email</li>

                    <li>Unified Link Contact Point Phone</li>

                    <li>Unified Link Party Identification</li>

                  </ul>
                </td>

                <td data-label="Object API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e522 ">
                  <ul>
                    <li>IndividualIdentityLink__dlm</li>

                    <li>ContactPointAddressIdentityLink__dlm</li>

                    <li>ContactPointAppIdentityLink__dlm</li>

                    <li>ContactPointEmailIdentityLink__dlm</li>

                    <li>ContactPointPhoneIdentityLink__dlm</li>

                    <li>PartyIdentificationIdentityLink__dlm</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Ruleset ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e513 ">Test</td>

                <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e516 ">Unified </td>

                <td data-label="Object Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e519 ">
                  <ul>
                    <li>Unified Individual Test</li>

                    <li>Unified Contact Point Address Test</li>

                    <li>Unified Contact Point App Test</li>

                    <li>Unified Contact Point Email Test</li>

                    <li>Unified Contact Point Phone Test</li>

                    <li>Unified Party Identification Test</li>

                  </ul>
                </td>

                <td data-label="Object API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e522 ">
                  <ul>
                    <li>UnifiedssotIndividualTest__dlm</li>

                    <li>UnifiedssotContactPointAddressTest__dlm</li>

                    <li>UnifiedssotContactPointAppTest__dlm</li>

                    <li>UnifiedContactPointEmailTest__dlm</li>

                    <li>UnifiedssotContactPointPhoneTest__dlm</li>

                    <li>UnifiedssotPartyIdentificationTest__dlm</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Ruleset ID" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e513 ">Test</td>

                <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e516 ">Link</td>

                <td data-label="Object Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e519 ">
                  <ul>
                    <li>Unified Link Individual Test</li>

                    <li>Unified Link Contact Point Address Test</li>

                    <li>Unified Link Contact Point App Test</li>

                    <li>Unified Link Contact Point Email Test</li>

                    <li>Unified Link Contact Point Phone Test</li>

                    <li>Unified Link Party Identification Test</li>

                  </ul>
                </td>

                <td data-label="Object API Names" class="slds-cell-wrap" style="vertical-align:top;" headers="d220605e522 ">
                  <ul>
                    <li>UnifiedLinkIndividualTest__dlm</li>

                    <li>UnifiedLinkContactPointAddressTest__dlm</li>

                    <li>UnifiedLinkContactPointAppTest__dlm</li>

                    <li>UnifiedLinkContactPointEmailTest__dlm</li>

                    <li>UnifiedLinkContactPointPhoneTest__dlm</li>

                    <li>UnifiedLinkPartyIdentificationFzzy__dlm</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [_Salesforce Help_: Fully Qualified Keys](https://help.salesforce.com/s/articleView?id=data.c360_a_fully_qualified_keys.htm&release=264.0.0&type=5 "Use Fully Qualified Keys (FQK) to avoid key conflicts when data from different sources are harmonized in the Data 360 data model.")
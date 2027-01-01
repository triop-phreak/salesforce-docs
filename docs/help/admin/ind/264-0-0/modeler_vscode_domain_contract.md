---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15d2eab2a99f5aa76b1a9d35b4d3ccd903aae71f3ff544d6475e59d037caad02
title: Domain Contract
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_domain_contract.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_domain_contract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 302fe15f932ce82a0489378b9cbee86f14b2574891979c8fe21b199be7a9fd45
description: A domain represents the data type used in the Consumer Goods Cloud offline mobile app. When you create a picklist in an org for use in the offline mobile app, create a domain representing this picklist in the Domain Contract. Configure the picklist mapping between the picklist and the Domain in the Salesforce org. The data types are transformed to domain records after the sync with the offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Domain Contract

A domain represents the data type used in the Consumer Goods Cloud offline mobile app. When you create a picklist in an org for use in the offline mobile app, create a domain representing this picklist in the Domain Contract. Configure the picklist mapping between the picklist and the Domain in the Salesforce org. The data types are transformed to domain records after the sync with the offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

The Domain contract contains information about the domains used in the CG Cloud offline mobile app. Use the domain information to define the simple properties in business objects and list objects, and in declarations in processes. The Domains.xml file resides in $workspace/contracts/SharedWebData.

There are several predefined domains available in Domains.xml that you can use when customizing contracts. For example: DomText, DomLanguage, DomBpaCustomerNumber, DomPKey, and DomBool. You can even reuse domains, for example - use of customer number (string) for an account and an order. Create domains to suit the requirements of your business.

Use the DomainRepository root to define the details of a domain in the Domain contract. This table lists the elements of DomainRepository.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55246e68">Attribute</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55246e71">Description</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55246e74">Value/Pattern</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d55246e77">Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e68 ">name</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e71 ">Specifies the unique name of the domain. Uses the prefix Dom in the name. For
            example, DomText.</td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e74 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e77 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e68 ">baseType</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e71 ">Specifies the data type of the domain. For information about the data types
            supported in the Consumer Goods Cloud offline mobile app, see <a href="https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_data_type_options.htm&amp;type=5&amp;language=en_US" target="_blank">Create Data Type</a>.</td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e74 ">
            <ul>
              <li>Toggle. Toggle is shown as a list of values.</li>

              <li>String</li>

              <li>Boolean</li>

              <li>Decimal</li>

            </ul>
          </td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e77 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e68 ">length</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e71 ">Specifies the data column length. The maximum length of the toggle code that is
            saved to the database is 16.</td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e74 ">Integer</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e77 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e68 ">Initializer</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e71 ">Use Initializer to define the default value for the domain or empty
            value.</td>

          <td data-label="Value/Pattern" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e74 ">String</td>

          <td data-label="Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d55246e77 ">Yes</td>

        </tr>
      </tbody>
    </table>

Sample XML code:

```
<DomainRepository>
  <Domain name="DomAgrAgreementType" baseType="Toggle" length="16">
    <Initializer>
      <Default value="'Basic'" />
      <Empty value="" />
    </Initializer>
  </Domain>
</DomainRepository>
```
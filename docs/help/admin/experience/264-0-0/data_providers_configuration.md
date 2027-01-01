---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e6fd8b3497cacf5e301fadc0b812720a3046c96292cc0e5ca37f53cb53153039
title: Configuring Apex Data Providers in Experience Builder (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/data_providers_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.data_providers_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e73f194dbb2bd8e77953daa9dccea92c84ecd27db922697bcd14ea13bf44d8fd
description: A data provider is a reference to a source of data. An Apex data provider is implemented as a function within an Apex class. A Salesforce Apex controller is an Apex class that stores information and logic related to a group of UI components. You can perform actions such as querying data, updating records, or invoking another Apex code using this logic.
products:
  - Experiences
release: "264"
---
# Configuring Apex Data Providers in Experience Builder (Beta)

A data provider is a reference to a source of data. An Apex data provider is implemented as a function within an Apex class. A Salesforce Apex controller is an Apex class that stores information and logic related to a group of UI components. You can perform actions such as querying data, updating records, or invoking another Apex code using this logic.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR sites</a></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Data Provider Configuration is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/?_ga=2.247987783.1372150065.1709219475-629000709.1639001992). Use of this pilot or beta service is at the Customer's sole discretion.

## Prerequisites

Verify that you meet these prerequisites:

- Ensure that your org has the **Enable enhanced features** permission turned on in Experience Sites.
- Ensure that your org has the **Use advance data binding in Lightning Web Runtime** permission turned on in LWR Sites.
- Create a simple website using the Experience Site Builder UI.

## Data Provider Addition and Data Binding

Create an Apex Class and Apex Method that you want to add as a data provider to a textbox component.

- The Apex class should be the valid name of the publicly available Apex class that contains at least one method annotated with `@AuraEnabled (cacheable=true scope='global')`. If you assign a namespace, you must prefix or qualify the Apex class with `Namespace_`
    
    ```
    public class ApexDataProviderDemo { @AuraEnabled(cacheable=true scope = 'global') public static Account getAccount(String name){ Account account = [SELECT FIELDS(STANDARD) FROM Account where Name =:name ]; return account; }} 
    ```
- An Apex controller method is only eligible to qualify for Apex data provider if that is annotated with `@AuraEnabled(cacheable=true scope='global')` and contains supported input parameters and return type.
- Render the site in the builder and add the bindings.

## Configuration of an Apex Data Provider

In the Add Data Provider window, enter a unique name for the data provider you want to add and select the type as Apex Data Provider. Provide the Apex class name, Apex method name, and Apex method parameters (is any).

![Add data source](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/add_data_source.png)

![Data binding expression](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/data_binding.png)

## Apex Data Provider Metadata

The metadata contains key blocks of information such as Expression key, Input Schema and Output Schema.

Expression Key:

- The format for the Apex data provider expression key should follow a developer name pattern and should not contain any predefined expression keys. Predefined expression keys include Product, Item, Order, Cart, Checkout, SplitShipment, User, Search, Wishlists, PurchasedProduct, MyProfile, Subscription, \_layout, \_metadata, $form, and $page.
- Expression keys have to be unique in the component hierarchy. For example, if there is a Grid present on the page which is associated with a data provider, and a Text block inside its repeater slot is also associated with a data provider, then the two data providers cannot have the same expression key. This avoids any conflicts when there are nested data providers in the hierarchy.

Input Schema: Consists of Apex class, Apex method, Apex method parameters, if required by the Apex method.

- Apex Class: The Apex class should be the valid name of the publicly available Apex class that contains at least one method. The Apex class should also be prefixed with namespace\_\_ if there is any 7 namespace required to access the Apex class.
- Apex Method: An Apex method is only eligible to qualify for Apex data provider if that is annotated with `@AuraEnabled(cacheable=true scope='global')` and contains supported input parameters and return type.
- Apex Method Parameters

 
| INPUT DATA TYPES | SUPPORTED FORMAT EXAMPLES |
| --- | --- |
| String | Any string. For example, "Lorem Ipsum" |
| Boolean | TrueFalse |
| Integer | 3744"3744" |
| Double | 3744.0"3744.0" |
| ID | 0D5B000001DVM9tkAh |

Output Schema: Output schema for Apex Data Provider is the data type. The fields consist of complex data types, returned by the associated Apex method. The output schema is used in data binding on the component having the Apex data provider configured. The component uses expressions to use data binding in this form: `{!<sfdcExpressionKey>.<fieldName>}`.

The field name can vary for describable and non-describable data types.

- Describable Data Type: The members of the describable data type are predefined and thus there is a definitive way to refer to them in the expression.
    
    For example, if the return type is Account sobject, the data binding expression is `{!<sfdcExpressionKey>. Name} or {!<sfdcExpressionKey>.Id} or {!<sfdcExpressionKey. customField__c}`
- Non-Describable Data Type: There is no definite way to refer to a non-describable data type in a data binding expression. For this, we use a pre-defined literal call value. For example, while referring a primitive data type in data binding, the expression is `{!<sfdcExpressionKey>.value}`

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d75519e316">DATA TYPE</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d75519e319">DATA BINDING EXPRESSION FORMAT</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">Boolean</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">Date</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">DateTime</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">Decimal</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">Double</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">ID</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">Integer</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">Long</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">Object</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.&lt;objectMemberName&gt;}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">String</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">Time</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">sObject-Known</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.&lt;fieldName&gt;}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">Generic sObject</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.&lt;fieldName&gt;}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">POJO/Apex Class</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <code>{&lt;!sfdcExpressionKey&gt;.&lt;fieldName&gt;}</code>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">Map</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <p>
                <code>{&lt;!sfdcExpressionKey&gt;.value.
         &lt;mapKey&gt;&lt;fieldName&gt;}</code>
              </p>
              <p style="margin-bottom:0;">Map's key with only boolean and string data types are
                supported.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="DATA TYPE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e316 ">List</td>

            <td data-label="DATA BINDING EXPRESSION FORMAT" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d75519e319 ">
              <p>
                <code>{&lt;!sfdcExpressionKey&gt;.value}</code>
              </p>
              <p style="margin-bottom:0;">Can be bound to
                a repeater item within a repeater component like Grid, List, etc.</p>
            </td>

          </tr>
        </tbody>
      </table>
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01f09f03aef72a5e6d1a422eafa208660ac3016029b5683c555c39dafd19cf80
title: Enable and Customize the Creation of an Enterprise Order in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_enable_the_creation_of_an_enterprise_order_in_enterprise_sales_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_creation_of_an_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a3bc9b482c2ca1586adf4b0e5b1b1d88d550ba44ab2931d5e9b97b4fb4d1be2
description: Enable your users to create and configure enterprise orders. Admins can customize the experience by changing the order layout, summary tab, and other components.
products:
  - Communications
release: "264"
---
# Enable and Customize the Creation of an Enterprise Order in Enterprise Sales Management (Managed Package)

Enable your users to create and configure enterprise orders. Admins can customize the experience by changing the order layout, summary tab, and other components.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

Sales agents can create an enterprise order from a quote to enrich it with additional information, including technical details such as installation date, router specifications, type of wiring required, and so on. Alternatively, they can skip creating a quote and create an enterprise order directly with all required technical information.

Review the steps to configure and customize the process of creating and configuring an enterprise order in Enterprise Sales Management.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note All the functionalities that apply to an enterprise quote also apply to an enterprise order—however, enterprise orders don't support discounts and cloning functionalities as of the Summer '23 release.

- **[Enable the Creation of an Enterprise Order Directly](https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_creation_of_an_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    Add the Create Enterprise Order button to the user interface so your sales representatives can find it next to the Create Enterprise Quote button on the Account record pages that they work on.
- **[Enable and Customize the Creation of an Enterprise Order from a Quote](https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_creation_of_an_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    Enable your users to create an enterprise order from an enterprise quote and enrich it with additional information, including technical details such as installation date, router specifications, type of wiring required, and so on.
- **[Update Order Layout Assignment in Enterprise Sales Management](https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_creation_of_an_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    Configure the Enterprise Order page layout assignment for the account object, so that the enterprise order details page shows appropriate enterprise order information and related actions.
- **[Customize the Summary Tab of the Enterprise Order Page](https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_creation_of_an_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    To extend or customize the default Summary tab interface of the enterprise order page, customize the b2bOrderSummaryConfig​ session variable. This session variable is the equivalent of the b2bQuoteSummaryConfig session variable that stores the configuration of the Summary tab of the enterprise quote page.
- **[Enable the Update of the Quote Status When Enterprise Orders or Final Orders Are Created from Quotes](https://help.salesforce.com/s/articleView?id=ind.comms_enable_the_creation_of_an_enterprise_order_in_enterprise_sales_management.htm&release=264.0.0&type=5)**  
    Enable your sales representatives to determine if enterprise orders or final orders were created from a quote, by viewing the quote status. Configure the `StatusModelMappingConfig` session variable as per your use case.

## Enable the Creation of an Enterprise Order Directly

Add the Create Enterprise Order button to the user interface so your sales representatives can find it next to the Create Enterprise Quote button on the Account record pages that they work on.

1. In Setup, click **Object Manager**, then click **Account**.
2. Click **Page Layouts**.
3. Select **Billing (Enterprise Sales Management) Layout**.
4. Add the **Create Enterprise Order** button to these sections:
    
    - Salesforce Mobile and Lightning Experience Actions
    - Account Detail, in Custom Buttons
5. Save your changes.

See Also:

[Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5&language=en_US)

[Create an Enterprise Order Directly in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_enterprise_order_directly.htm&release=264.0.0&type=5 "Skip creating a quote and create an enterprise order that has all the necessary technical information directly.")

## Enable and Customize the Creation of an Enterprise Order from a Quote

Enable your users to create an enterprise order from an enterprise quote and enrich it with additional information, including technical details such as installation date, router specifications, type of wiring required, and so on.

1. Make the Create Enterprise Order button available on the enterprise quote page:
    1. In the App Launcher, find and select **Vlocity Cards**.
    2. In the Layouts and Cards section, click **b2bSampleAppCard**.
    3. Set the value of the `QuoteToEnterpriseOrderEnabled` layout session variable as `true`.
        
        The default value of this session variable is "false".
2. To customize or extend the default functionality that creates an enterprise order from a quote, make appropriate changes to the `quoteToEnterpriseOrderCreateSteps` session variable.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64396e297">JSON Node</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64396e300">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">createSteps</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">A JSON list that contains <code>Quote</code> related objects and their details arranged in the appropriate sequence to create an enterprise order.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">stepName</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">Stores the name of the step.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">className</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">Stores the name of the implementation class for the step.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">sourceObj</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">Stores the name of the source object.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">destinationObj</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">Stores the name of the target object that is created as a result of this step.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">fieldsToExclude</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">A JSON array that contains source object fields that must not be copied to the target object.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">orderBy</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">Stores the value of the "order by" clause for source objects.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">filterOnObject</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">Stores the object that is used to filter the source object records.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">filterForNextStep</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">Stores the filter name that is used in subsequent enterprise order creation steps.</td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">dependentFields</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">
                      <p>Stores the mapping of destination object fields to source object fields. This mapping is used to identify equivalent destination object field values of source object field values.</p>
                      <p style="margin-bottom:0;">For example, the Order Member object contains the order ID field, that is the equivalent of the quote ID field of the Quote Member object. The order ID value is determined by mapping the order ID field to the quote ID field.</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">srcToDestinationFieldMapping</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">Stores the mapping of source object fields to destination object fields. Populates destination object field values from corresponding source object field values with no changes. </td>

                  </tr>
                  <tr class="">
                    <td data-label="JSON Node" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e297 ">filterFieldName</td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d64396e300 ">Stores the name of the source object field that is used to filter source object records.</td>

                  </tr>
                </tbody>
              </table>

See Also:

[Manage Orders in Enterprise Sales Management (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_enterprise_order_from_a_quote.htm&release=264.0.0&type=5 "Create and modify orders from quotes, directly as orders, and submit final orders in Enterprise Sales Management.")

## Update Order Layout Assignment in Enterprise Sales Management

Configure the Enterprise Order page layout assignment for the account object, so that the enterprise order details page shows appropriate enterprise order information and related actions.

Assign **Enterprise Order (Enterprise Sales Management) Layout** to the System Administrator and Sales Representative profiles, for the Enterprise Order record type.

See Also:

[Assign Page Layouts to Profiles or Record Types](https://help.salesforce.com/s/articleView?id=sf.customize_layoutassign.htm&language=en_US)

[Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&type=5&language=en_US)

## Customize the Summary Tab of the Enterprise Order Page

To extend or customize the default Summary tab interface of the enterprise order page, customize the b2bOrderSummaryConfig​ session variable. This session variable is the equivalent of the b2bQuoteSummaryConfig session variable that stores the configuration of the Summary tab of the enterprise quote page.

1. In the App Launcher, find and select **Vlocity Cards**.
2. In the Layouts and Cards section, click **b2bSampleAppCard**.
3. Configure the **b2bOrderSummaryConfig**​ session variable as per your use case.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)
    
    Note To show your custom fields on the Summary tab of the enterprise order page, add the fields in the APIConfig->connectedCallBack->getCartItems->params->fields section.
    
    ```
    {
        "columnMap": [
            {
                "label": "Id",
                "valueMap": "Id.value",
                "visible": false
            },
            {
                "label": "Group/Member",
                "valueMap": "gm"
            },
            {
                "label": "Name",
                "valueMap": "Name",
                "collapsable": true,
                "showAttrs": true
            },
            {
                "label": "Quantity",
                "valueMap": "Quantity.value",
                "align": "center"
            },
            {
                "label": "One Time Total",
                "valueMap": "%vlocity_namespace%__OneTimeTotal__c.value",
                "dataType": "Currency",
                "align": "right"
            },
            {
                "label": "Recurring Total",
                "valueMap": "%vlocity_namespace%__RecurringTotal__c.value",
                "dataType": "Currency",
                "align": "right"
            }
        ],
        "groupMap": [
            {
                "condition": "%vlocity_namespace%__OrderMemberId__r.%vlocity_namespace%__MemberType__c == Location",
                "valueMap": [
                    "%vlocity_namespace%__OrderMemberId__r.%vlocity_namespace%__StreetAddress__c",
                    "%vlocity_namespace%__OrderMemberId__r.%vlocity_namespace%__City__c",
                    "%vlocity_namespace%__OrderMemberId__r.%vlocity_namespace%__State__c"
                ]
            },
            {
                "condition": "%vlocity_namespace%__OrderMemberId__r.%vlocity_namespace%__MemberType__c == Subscriber",
                "valueMap": [
                    "%vlocity_namespace%__OrderMemberId__r.Name"
                ]
            },
            {
                "condition": "%vlocity_namespace%__OrderGroupId__r",
                "valueMap": [
                    "%vlocity_namespace%__OrderGroupId__r.Name"
                ]
            }
        ],
        "APIConfig": {
            "connectedCallback": {
                "getCartItems": {
                    "type": "ApexRemote",
                    "remoteClass": "CpqAppHandler",
                    "params": {
                        "methodName": "getCartsItems",
                        "cartId": "this.params.id",
                        "fields": "%vlocity_namespace%__ValidationDate__c,%vlocity_namespace%__IsValidated__c,%vlocity_namespace%__BillingAccountId__r.BillingAddress,%vlocity_namespace%__ServiceIdentifier__c,%vlocity_namespace%__ConnectDate__c,%vlocity_namespace%__OrderMemberId__r.%vlocity_namespace%__StreetAddress__c,%vlocity_namespace%__OrderMemberId__r.%vlocity_namespace%__MemberType__c,%vlocity_namespace%__OrderGroupId__r.Name,%vlocity_namespace%__OrderGroupId__r.%vlocity_namespace%__MemberType__c,%vlocity_namespace%__OrderMemberId__r.Name,%vlocity_namespace%__OrderMemberId__r.%vlocity_namespace%__City__c,%vlocity_namespace%__OrderMemberId__r.State__c",
                        "pagesize": "10",
                        "price": false,
                        "priceDetailsFields": "%vlocity_namespace%__OneTimeCharge__c,%vlocity_namespace%__OneTimeManualDiscount__c,%vlocity_namespace%__OneTimeCalculatedPrice__c,%vlocity_namespace%__OneTimeTotal__c,%vlocity_namespace%__RecurringCharge__c,%vlocity_namespace%__RecurringCalculatedPrice__c,%vlocity_namespace%__RecurringTotal__c",
                        "validate": false
                    }
                }
            }
        }
    }
    ```

## Enable the Update of the Quote Status When Enterprise Orders or Final Orders Are Created from Quotes

Enable your sales representatives to determine if enterprise orders or final orders were created from a quote, by viewing the quote status. Configure the `StatusModelMappingConfig` session variable as per your use case.

1. In the App Launcher, find and select **Vlocity Cards**.
2. In the Layouts and Cards section, click **b2bSampleAppCard**.
3. Set the value of the `StatusModelMappingConfig` session variable to the status to update the quote to—as per your use case.
    
    Ensure that this value is one of the quote status picklist values.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab238fefd55d1f3d739c76989d852ce33bb8b45eda1146ec0174baabc0347a5f
title: Create a Direct-DMO Related List Enrichment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_create_a_related_list_direct_dmo_enrichment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_related_list_direct_dmo_enrichment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 581236a3223951818b292ebd7bf3cea791fb63b12bebf9a37ad68d5d5e9d4374
description: Add information to a Salesforce object related list from a Data Cloud DMO by using a direct relationship between the DMO and the Salesforce object. The direct relationship doesn't require that you complete identity resolution for the DMO. For example, a Vehicle object in Automotive Cloud can have a related list of Vehicle Telematics Event DMO records from Data Cloud.
products:
  - Data 360
release: "264"
---
# Create a Direct-DMO Related List Enrichment

Add information to a Salesforce object related list from a Data Cloud DMO by using a direct relationship between the DMO and the Salesforce object. The direct relationship doesn't require that you complete identity resolution for the DMO. For example, a Vehicle object in Automotive Cloud can have a related list of Vehicle Telematics Event DMO records from Data Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d210833e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e67 ">To view enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e67 ">View Setup </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e67 ">To view a specific enrichment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e67 ">
              <p style="margin-bottom:0;">You must have access to the data space used in the enrichment. </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e67 ">To create or update enrichments: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e67 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e67 ">To view the related list:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e67 ">
              <p>You have access through the Data Cloud. </p>
              <p>User permission set to the data
                space</p>
              <p style="margin-bottom:0;">Alternatively, if you enabled enhanced security data spaces, in the user
                permission set data access level for the data space, make sure to enable the
                controlled by parent setting. </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d210833e131">Object Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e131 ">To view enrichments in Object Manager:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e131 ">Data Model Objects object Read permission</td>

          </tr>
          <tr class="">
            <td data-label="Object Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e131 ">To create or update enrichments:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d210833e131 ">Data Model Objects object Create, Update, and Delete permissions</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Read [Enrichment Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_considerations.htm&release=264.0.0&type=5 "Learn vital information about security, data storage, cost, deletion, and other considerations before you create enrichments to use Data 360 data in your org.") before starting this task.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note It's not possible to hyperlink data in the related list to the corresponding CRM object's record detail page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note CRM–DMO relationships do not sync from home to companion orgs. You must create the relationship directly on the companion org.

To create a direct-DMO related list enrichment:

1. Create a direct relationship between the Salesforce object and the DMO. In the Data Cloud app, click **Data Model**, and then click your DMO.
2. On the DMO detail page, in the Relationships tab, click **Edit**, and then click **New Relationship**.
3. Select a DMO field that identifies the DMO record, such as an ID, and that's used to match the DMO record with the Salesforce record.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note To find out which Salesforce objects are available for enrichment, see "Supported Source and Target Objects for Direct-DMO Related Lists" in [Enrichment Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_considerations.htm&language=en_US&type=5). If you have person accounts enabled, you can also add the related list to a person account.
4. For cardinality, select **N:1**.
    
    The 1:1 cardinality isn't supported for the direct-DMO relationship.
5. For Related Object, select **CRM** to relate the object to a Salesforce object, and then select a field.
    
    The field you select identifies the record, such as an ID, and is used to match the Salesforce record with the DMO record. The fields list is filtered to show only ID and string fields.
6. Save your work.
7. Add a dynamic related list to the object's record page. See [Create Dynamic Related Lists in Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_dynamic_related_list.htm&type=5&language=en_US).
8. For Related List, select the relationship you created.
9. Add any fields to show in the related list, and then save your work.

![bookmark](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/bookmark_60.png) [Create a Permission Set for a Related List Enrichment](https://help.salesforce.com/s/articleView?id=data.c360_a_create_a_related_list_permset.htm&release=264.0.0&type=5 "Control which users can see a related list enrichment by assigning them to a permission set that has access to the Data Cloud data space.")

**Supported Source and Target Objects for Direct-DMO Related List Enrichments**

You can create a direct-DMO related list enrichment on these target objects.

- Account
- Asset
- Case
- Contact
- Contract
- Custom Object
- Fleet
- FinancialAccount
- Lead
- Product
- Opportunity
- Order
- Vehicle
- Work Order
- Work Order Line Item

**Targeting Person Accounts**

Starting in Winter '26, you can link direct-DMO related list enrichments to Person Account objects. To ensure your relationships are configured correctly and effectively, follow these considerations.

You can use matching fields to link data between a DMO and a record page, like a Person Account. A Person Account combines fields from Account and Contact objects into a single view. So when you choose matching fields for a Person Account, you’ll see a list of available fields from its Account and Contact sources. You can use these fields to match records between your source DMO and the target Person Account object.

This improves flexibility for creating relationships. For example, you can match records based on business-centric Account fields (like AccountNumber) or person-centric Contact fields (like PersonEmail).

Your source DMO must contain a field that logically corresponds to the matching field that you select for the target Person Account object. For example, if you set your matching field to PersonEmail, your DMO must have a field that contains the customer’s email address.

Recommended Matching Fields for Person Accounts   
| Matching field | source object | use case |
| --- | --- | --- |
| ContactId | Contact | Recommended when your source DMO is keyed to the Salesforce Contact ID of the individual. |
| AccountId | Account | Recommended when your source DMO is keyed to the Salesforce Account ID of the Person Account record. |
| PersonEmail | Contact | A common and effective choice for matching records based on the customer's email address. |

Let’s say you want to display a list of a customer’s recent support tickets from an external system on their Person Account record page. The support ticket data is in an ExternalTickets DMO, which contains a Customer\_Email\_\_c field. Follow these steps to set this up.

1\. In Setup, navigate to **Data Cloud Enrichments**.

2\. Click **New** to create a new enrichment.

3\. Select **Related List Enrichment** and **Direct DMO**.

4\. For the enrichment, set **Source DMO** to ExternalTickets and **Target CRM Object** to Contact.

5\. For the **Matching Fields**, set **Source DMO Field** to **Customer\_Email\_\_c** and **Target CRM Object Field** to Email (on the Contact object).

6\. Save the enrichment.

7\. Add the related list to the Account with the **Person Account** record type. The relationship should have the **\_\_pr** suffix.

#### See Also

- [_Salesforce Help_: Enrichment Troubleshooting](https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_troubleshooting.htm&release=264.0.0&type=5 "Diagnose issues with enrichments and fix them.")
- [_Salesforce Help_: Enrichment Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_enrichment_considerations.htm&release=264.0.0&type=5 "Learn vital information about security, data storage, cost, deletion, and other considerations before you create enrichments to use Data 360 data in your org.")
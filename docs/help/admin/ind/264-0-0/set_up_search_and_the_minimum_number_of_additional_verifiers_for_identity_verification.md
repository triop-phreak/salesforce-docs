---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b96849a22afd694733c061fe437eccaa44032a801b0efb08be8fb1a6758b543a
title: Set Up Search and the Minimum Number of Additional Verifiers for Identity Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/set_up_search_and_the_minimum_number_of_additional_verifiers_for_identity_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.set_up_search_and_the_minimum_number_of_additional_verifiers_for_identity_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8ad82a28da1dfb96bbd18c7afba50a3cfd97fb9a782e1b6758e0aaadadf1205
description: When someone contacts a customer service representative (CSR) or a contact center agent (CCA) with a request, the CSR or CCA first searches for the person. To set up how the search works, create an identity verification process detail record. You can also specify the minimum number of additional verifying questions to ask.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Search and the Minimum Number of Additional Verifiers for Identity Verification

When someone contacts a customer service representative (CSR) or a contact center agent (CCA) with a request, the CSR or CCA first searches for the person. To set up how the search works, create an identity verification process detail record. You can also specify the minimum number of additional verifying questions to ask.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6636e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6636e38 ">To use external data source:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6636e38 ">The profile of the CSR or CCA user must have the View Setup and Configuration
              administrative permission.</td>

          </tr>
        </tbody>
      </table>

The default Identity Verification Process Detail record enables text-based search of account records in Salesforce and uses Id as the unique identifier for search records. To configure a different object for identity verification, or change the number of additional verifiers, create an Identity Verification Process Detail record.

Your business sometimes needs multiple verifications. For example, if an authorized customer representative contacts you on behalf of a customer, you verify both the representative and the customer before processing the request. To verify multiple parties, create Identity Verification Process Detail records for each person to verify:

- One record to search and verify the representative
- One record to search and verify the person they’re representing

Then, link the records using the Linked Identity Verification Process Detail field in the process detail record for the representative. The data required to perform the additional verifications using the linked subflow, Verify Linked Customer Identity, is defined in the linked process detail record. For example, suppose the data to verify authorized representatives resides in contact records and the data to verify their customers resides in account records. You create two process detail records, one for the Contact object and the other for the Account object. Specify the process detail record for the Account object in the Linked Identity Verification Process Detail field of the process detail record for Contact.

By default, the search results window shows up to 10 search results when the data source is Salesforce. To change this limit, contact your Salesforce representative.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)

Note If your org is Person Account-enabled and you use the Account object for identity verification, person account records are queried. Otherwise, business account records are queried.

1. In Identity Verification Settings, click **Set Up Search**.
2. Click **New Identity Verification Process Detail**.
3. Enter a label and a name for the record.
    
    The Name field stores the unique name of the record used by the API and managed packages. Begin the name with a letter and use only alphanumeric characters and underscores. Don’t end the name with an underscore or use two consecutive underscores.
4. Select the process definition record you want to associate your process detail record with in the Identity Verification Process Definition field.
5. Enter a search sequence number.
    
    The search sequence number determines the order in which the Search Type picklist values appear to your users in the identity verification flow.
6. Select the data source:
    - External: Select this option if the representative and customer records and verification data reside outside Salesforce.
    - Salesforce: Select this option if the representative and customer records and verification data reside in Salesforce.
7. Select the search type.
    
    With Text-Based search, a CSR or CCA enters search keywords in the Search field. With Object-Based search, a CSR or CCA uses available fields to search for data in Salesforce. For example, if you configure first name and account number as search fields, a CSR or CCA uses those fields for search.
    
    If your data resides in an external data source and you use the Verify Customer Identity V2 flow template, then use the text-based search type.
8. Enter the object used for the verification process.
    
    For example, if your customer records are stored in the Contact object, enter Contact.
9. Enter the field that uniquely identifies a record.
    
    For example, ID, policy number, and account number uniquely identify records.
10. Enter conditions used to filter the search results.
    
    For example, if you want to search only Person Account records, enter isPersonAccount = true.
    
    Use the AND operator to enter multiple conditions. The OR operator isn’t supported.
11. Enter the values used to sort and order the search results.
    
    For example, if you want to sort the results by policy date and arrange the results in a descending order, enter PolicyDate\_\_c Desc.
12. Enter the minimum number of additional verifying questions that a customer or their representative has to answer.
    
    For example, to require customers or their representatives to answer at least one of the configured additional questions, enter 1.
13. To use an external data source to search for customers or their representatives’ records and to get verification data, select the custom Apex class.
14. Mark the record active.
15. If your process requires two or more levels of verification, select the linked Identity Verification Process Detail record.
16. Enter the name of the field that contains information about the related record that's shown to the CCA after identity verification is successful.
17. Save your changes.

#### See Also

- [Configure Default Settings in Profiles](https://help.salesforce.com/s/articleView?id=platform.users_profiles_using_enhanced_ui.htm&type=5&language=en_US)
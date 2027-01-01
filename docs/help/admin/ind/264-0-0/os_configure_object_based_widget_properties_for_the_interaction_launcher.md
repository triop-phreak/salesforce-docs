---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3109fcab4fbd81615835a442c51f6c9bfce816029367201082133a3419c519dd
title: Configure Object-Based Widget Properties for the Interaction Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_configure_object_based_widget_properties_for_the_interaction_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_configure_object_based_widget_properties_for_the_interaction_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 723c72ab655462ad742a4de7e10f360a3e25c178dc6ac4c5bd28ef674a04ee26
description: Create one or more search widgets to add to an Interaction Launcher component to enable an agent to launch a search that starts a customer interaction. Configure an object-based widget for your Interaction launcher to retrieve a search request and search response from specified fields of an sObject, such as Account.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Configure Object-Based Widget Properties for the Interaction Launcher

Create one or more search widgets to add to an Interaction Launcher component to enable an agent to launch a search that starts a customer interaction. Configure an object-based widget for your Interaction launcher to retrieve a search request and search response from specified fields of an sObject, such as Account.

Create the Interaction Launcher. See [Create a Vlocity Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_create_a_vlocity_interaction_launcher.htm&release=264.0.0&type=5 "Create one or more search widgets to add to an Interaction Launcher component to enable an agent to launch a search that starts a customer interaction. For example, a customer service agent may launch a search to verify the information for the primary contact of an account. Once verified, the customer agent launches the interaction console tab to see a 360-degree view of that contact's interaction history, access all available actions, take notes about the interaction, and complete, cancel, or resume the interaction.").

1. Select **Object Based** as **Record Type**.
2. In the **Type** dropdown field, select the layout for the search results:
    
    - **Related Party**: To display a three-column layout where **Party Name** is listed in the first column, **Source Role** is listed in the second column and action buttons, such as **Verify**, are listed in the third column, select this option.
        
        ![Interaction Launcher Related Party Search Results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_launcher_related_party_search_results.png)
    - **Caller Identification**: To display a two-column layout where search results fields are listed in the first column and action buttons, such as **Verify**, are listed in the second column, select this option.
        
        ![Interaction Launcher Caller ID Search Results](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/interaction_launcher_caller_identification_search_results.png)
3. In the Search Object Name field, enter the name of the object to search. For example, Asset, Contact, or %NS%\_\_PolicyPartyRelationship\_\_c, where %NS% is dynamically replaced with your Vlocity namespace prefix.
4. In the Search Field, enter the data fields necessary to perform the search. Separate multiple entries by a comma. Make sure there are no spaces between the entries. For example, FirstName,LastName,%NS%\_\_ProducerNumber\_\_c.
5. In the Results Fields, enter the fields to display in the search result. Separate multiple entries by a comma. Make sure there are no spaces between the entries.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)
    
    Note
    
    The search results page paginates when more than ten results are returned.
6. In the Result Verification Fields, enter the fields to verify before the interaction continues. Separate multiple entries by a comma. Make sure there are no spaces between the entries.
7. To filter out duplicate entries, in the **Result Unique Field**, enter the name of the object to use as a filter.
    
    For example, a search for an asset party relationship based on a party name might return duplicates because the same party has many relationships to the same policy with different roles. However, entering Asset.AccountId in the **Result Unique Field** returns search results with distinct policy holder IDs.
8. If this search widget is a secondary search, enter the **Previous Search Context Id Field** of the previous search widget, such as %NS%\_AccountId.
9. To return hidden fields queried from the search object, enter field names in the **Additional Result Fields** input field. Use these hidden search fields to pass information down to the interaction object. Separate multiple entries by a comma. Make sure there are no spaces between the entries.
10. To filter search results, in the **Filter** input field, enter a formula where a field is checked against a value by an operator. For example, %NS%\_\_Role\_\_c!='Carrier'.
11. To launch role-based actions, enter the name of an object in the **Reference Object Name** field.
    
    For example, enter **Asset** for a Policy search. If the policy is not related to any party, a set of role-based actions display. The reference object gets a list of role-based actions and passes the policy Id to the actions.
12. Enter additional verification fields in the **Optional Verification Fields** input field. Separate multiple entries by a comma. Make sure there are no spaces between the entries. This property works with the **Min # of Optional Verification Fields** property.
    
    For example, if there are two optional verification fields such as Name,Email, and the minimum number of optional verification fields is 1, then the customer interaction agent needs to verify Name or Email, not both.
13. (Optional) To update the layout of the Interaction Launcher component, see [Update the Layout of an Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_update_the_layout_of_an_interaction_launcher.htm&release=264.0.0&type=5 "The Interaction Launcher is a utility component in the Vlocity Interaction Launcher Console app. Change the look of the Interaction Launcher component by configuring its settings.").

To add your Interaction Launcher to a Console app, see [Add the Vlocity Interaction Launcher to a Console App](https://help.salesforce.com/s/articleView?id=ind.os_add_the_vlocity_interaction_launcher_to_a_console_app_1.htm&release=264.0.0&type=5 "Add the Vlocity Interaction Launcher utility to a Lightning Console app. Call service agents use the Interaction Launcher to search and verify the role of a caller. The console displays only the data and transactions that the caller has permissions to see.").
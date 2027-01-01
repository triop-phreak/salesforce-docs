---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 285db4efa500540e9ebda54c2ab060a121a2db24faed7db46012f6b0d539814e
title: Create a Customer Interaction Record With Data Mapper
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_a_customer_interaction_record_with_dataraptor.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_a_customer_interaction_record_with_dataraptor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ede3999e13552c104baff9205636d0601575162dee02d00814e9ef6d8b57abc3
description: Create records once a customer interaction is complete by configuring a Data Mapper to run after users click the Launch Console button. For example, you can create a new record from any object and populate data collected from the interaction launcher into the record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Customer Interaction Record With Data Mapper

Create records once a customer interaction is complete by configuring a Data Mapper to run after users click the **Launch Console** button. For example, you can create a new record from any object and populate data collected from the interaction launcher into the record.

1. In your org, go to the Vlocity Data Mapper Designer and click **New** to create a new Data Mapper Load. See [Create an Omnistudio Data Mapper Load](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_dataraptor_load.htm&type=5&language=en_US).
2. In the **Create: Vlocity Data Mapper Bundle** window, configure these properties:
    
    - **Data Mapper Bundle Name**: In upper camel case, enter a name for the Data Mapper such as CreateInteractionAccountDm. This name is used in the **Interaction Creation Bundle Name** field in your Interaction Launcher widget.
    - **Interface Type**: Select **Load**.
    - **Input Type**: Select **JSON**.
    - **Output Type**: Select **SObject**.
3. In the **OBJECTS** tab, click the **+Add Object** button to add an sObject. This is the object record an Interaction Launcher creates at the end of an interaction. Find and select the **NS\_\_CustomerInteraction\_\_c object**. Replace the NS variable with the namespace of the Vlocity package you are using. For more information on finding the namespace of your package, see [Viewing the Namespace and Version of the OmniStudio for Vlocity Package](https://help.salesforce.com/s/articleView?id=xcloud.os_viewing_the_namespace_and_version_of_the_omnistudio_vlocity_package.htm&type=5&language=en_US).
4. In the **FIELDS** tab, click the **+** link to add a field, from the Interaction Launcher, to populate the object:
    
    - In the **Input JSON path**, enter recordId. This refers to the object record ID identified and verified in the Interaction Launcher when the interaction is Object Based. See [Create a Vlocity Interaction Launcher](https://help.salesforce.com/s/articleView?id=ind.os_create_a_vlocity_interaction_launcher.htm&release=264.0.0&type=5 "Create one or more search widgets to add to an Interaction Launcher component to enable an agent to launch a search that starts a customer interaction. For example, a customer service agent may launch a search to verify the information for the primary contact of an account. Once verified, the customer agent launches the interaction console tab to see a 360-degree view of that contact's interaction history, access all available actions, take notes about the interaction, and complete, cancel, or resume the interaction.").
    - In the **Domain Object Field**, enter a field from the dropdown. This field is found on the object set in the **Input JSON path**. For example, to populate the AccountId, select the NS\_\_AccountId\_\_c object field.
5. To test your Data Mapper Load, in the **PREVIEW** tab:
    
    - Enter JSON test data in the **Input** pane. For example, `{ "recordId": "0013i000003eudKAAQ" }`. Click the **Execute** button.
    - In the **Objects Created** pane, a link to a new Customer Interaction record displays. Click on the link to view the new record.
        
        ![Creation Interaction Data Mapper Preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/identity_verification/images/vlocity_interaction/creation_interaction_dr_preview.png)
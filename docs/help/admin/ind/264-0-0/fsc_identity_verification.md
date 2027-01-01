---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c900289acface20fb9459059818dd81ba7391b50556705f6a852c8c05a288884
title: Identity Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_identity_verification.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_identity_verification.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3697ac33fcf8edd9265a90249d4dc66997acbd9253bd302bb098bd3a9ba6d5e0
description: The Identity Verification feature gives you the ability to verify the identity of a customer before you share any sensitive information with them. Organizations across the world are required to comply with regulations that help to ascertain the customer’s identity and provide protection from losses and fraud. Failure to follow these regulations has legal consequences. Organizations must ensure that any person who seeks confidential information must first prove their identity and access.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Identity Verification

The Identity Verification feature gives you the ability to verify the identity of a customer before you share any sensitive information with them. Organizations across the world are required to comply with regulations that help to ascertain the customer’s identity and provide protection from losses and fraud. Failure to follow these regulations has legal consequences. Organizations must ensure that any person who seeks confidential information must first prove their identity and access.

The details a person must provide to prove their identity depends on the business. For example, the customer service representative (CSR) or contact center agent (CCA) can ask the person to confirm the social security number, birth date, insurance details, or driver’s license number.

The person contacting the call center can be a genuine customer, a parent or guardian of a minor customer, or an authorized representative of a customer. If a caller wants sensitive information, an agent must verify the caller’s identity first.

To use the Identity Verification feature, customize the identity verification process to meet your specific business and legal requirements. Learn more about the Identity Verification flow templates so that you can configure the verification page components based on your business requirements.

- **[Components of Identity Verification](https://help.salesforce.com/s/articleView?id=ind.components_of_identity_verification.htm&release=264.0.0&type=5)**  
    Identity verification relies on identity verification objects and identity verification flows. Identity verification also needs one of the three objects—Engagement Interaction, Messaging Session, or Voice Call—along with the Engagement Attendee and Engagement Topic objects.
- **[How Identity Verification Works](https://help.salesforce.com/s/articleView?id=ind.how_identity_verification_works.htm&release=264.0.0&type=5)**  
    How a CSR or CCA verifies a customer or their representative’s identity depends on the identity verification flow template that’s used to configure the process. Sometimes you’re required to verify only a caller or a customer’s identity. Or, if someone is seeking information on another person’s behalf, you’re required to verify both identities. In addition, some identity verification flows store interaction details. Your identity verification flow can also store interaction details. If someone is calling on another person’s behalf, verify both identities.
- **[Define the Link Between Identity Verification Process Configuration and Flow](https://help.salesforce.com/s/articleView?id=ind.define_the_link_between_identity_verification_process_configuration_and_flow.htm&release=264.0.0&type=5)**  
    The Identity Verification Process Definition object links the identity verification process configuration to the identity verification flow. It also defines the layout of the search screen. To pass the configuration information to the flow, create a process definition record.
- **[Set Up Search and the Minimum Number of Additional Verifiers for Identity Verification](https://help.salesforce.com/s/articleView?id=ind.set_up_search_and_the_minimum_number_of_additional_verifiers_for_identity_verification.htm&release=264.0.0&type=5)**  
    When someone contacts a customer service representative (CSR) or a contact center agent (CCA) with a request, the CSR or CCA first searches for the person. To set up how the search works, create an identity verification process detail record. You can also specify the minimum number of additional verifying questions to ask.
- **[Set Up Fields for Search and Verification](https://help.salesforce.com/s/articleView?id=ind.set_up_fields_for_search_and_verification.htm&release=264.0.0&type=5)**  
    The Identity Verification Process Field object enables you to determine what a CSR or CCA sees, such as which fields appear in search results or which fields must be verified. Create an Identity Verification Process Field record for each field that is part of your identity verification process.
- **[Create an Identity Verification Flow](https://help.salesforce.com/s/articleView?id=ind.create_an_identity_verification_flow.htm&release=264.0.0&type=5)**  
    Create a flow using the Verify Caller Identity, the Verify Customer Identity V2, or the Verify Customer Identity Base V2 flow template.
- **[Make the Identity Verification Flow Available to Users](https://help.salesforce.com/s/articleView?id=ind.make_the_identity_verification_flow_available_to_users.htm&release=264.0.0&type=5)**  
    To enable your users to perform identity verification, make the flow available to them.
- **[Disable Automatic Creation of Attendees](https://help.salesforce.com/s/articleView?id=ind.disable_automatic_creation_of_attendees.htm&release=264.0.0&type=5)**  
    When a customer initiates an engagement with a CSR or CCA, an engagement attendee record that contains the name of the internal attendee—CSR or CCA—is automatically created. You can disable this automatic creation of internal attendees by turning off Auto-creation of Internal Attendee Record.
- **[Enable Users to Track the Progress of Engagement Interactions Visually](https://help.salesforce.com/s/articleView?id=ind.enable_users_to_track_the_progress_of_engagement_interactions_visually.htm&release=264.0.0&type=5)**  
    Use Path Assistant to create paths to guide your users through the steps of a business process, such as working on an engagement interaction from initiation to successful resolution. Simply configure a path assistant on the Engagement Interaction object and then add the Path component to the Engagement Interaction record page.
- **[Engagement Interaction Record Sharing and Ownership](https://help.salesforce.com/s/articleView?id=ind.engagement_interaction_record_sharing_and_ownership.htm&release=264.0.0&type=5)**  
    Use the Sharing Settings page to manage your organization-wide sharing defaults for Engagement Interaction. Manage user access to engagement interactions using role hierarchies. Facilitate prioritization and assignment of engagement interactions using queues.
- **[Use External Data for Identity Verification](https://help.salesforce.com/s/articleView?id=ind.use_external_data_for_identity_verification.htm&release=264.0.0&type=5)**  
    If the data required to verify a caller resides outside of Salesforce, configure the identity verification process to use data from an external source.
- **[Identity Verification Flows](https://help.salesforce.com/s/articleView?id=ind.identity_verification_flows.htm&release=264.0.0&type=5)**  
    The flow templates for identity verification are designed to help organizations obey regulations that protect sensitive information.
- **[Flow Screen Input Component: Display Search Results](https://help.salesforce.com/s/articleView?id=ind.flow_screen_input_component_display_search_results.htm&release=264.0.0&type=5)**  
    Display the results of searches for callers and customers to the CSR or CCA. The component appears in the Verify Customer Identity V2 and the Verify Linked Customer Identity V2 flow templates.
- **[Flow Screen Input Component: Display Verification Results](https://help.salesforce.com/s/articleView?id=ind.flow_screen_input_component_display_verification_results.htm&release=264.0.0&type=5)**  
    Display a message to a CSR or CCA indicating that verification was successful. The component appears in the Verify Customer Identity V2 and the Verify Linked Customer Identity V2 flow templates.
- **[Flow Screen Input Component: Search for Customer](https://help.salesforce.com/s/articleView?id=ind.flow_screen_input_component_search_for_customer.htm&release=264.0.0&type=5)**  
    Enable users to search Salesforce or an external data source for callers and customers as part of the identity verification process. The component appears in the Verify Customer Identity V2 and the Verify Linked Customer Identity V2 flow templates.
- **[Invocable Actions](https://help.salesforce.com/s/articleView?id=ind.identity_verification_invocable_actions.htm&release=264.0.0&type=5)**  
    Learn about the object-level access that's required for using invocable actions.
- **[Prevent Theft of Confidential Data](https://help.salesforce.com/s/articleView?id=ind.prevent_theft_of_confidential_information.htm&release=264.0.0&type=5)**  
    Organizations must comply with regulations that govern sensitive information. Failure to comply can have serious legal consequences. As a customer service representative (CSR) or contact center agent (CCA), it’s important to verify a customer’s identity before giving out the information that they seek.
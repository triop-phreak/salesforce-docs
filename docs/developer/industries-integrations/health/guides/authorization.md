---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e01b5f02ac05056bfe46780d2fd8634d09c2863a9aa6a4082332aae3cfcd0145
title: Authorization
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/health/guides/authorization.md
canonical_url: https://developer.salesforce.com/docs/industries/health/guide/authorization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a1e87cd5506990430d148d7560288a85874171d9fb71bd65fef7c8735918494
products:
  - Health
---
# Authorization

For a client application to access REST API resources, it must be authorized as a safe visitor. To implement this authorization, use an external client app and an OAuth 2.0 authorization flow.

## Create an External Client App

An external client app requests access to REST API resources on behalf of the client application. For an external client app to request access, it must be integrated with your org’s REST API using the OAuth 2.0 protocol. OAuth 2.0 is an open protocol that authorizes secure data sharing between applications through the exchange of tokens.

For instructions to configure an external client app, see [Create an External Client App](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm&type=5) in _Salesforce Help_. Specifically, follow the instructions in [Enable OAuth Settings for API Integration](https://help.salesforce.com/articleView?id=connected_app_create_api_integration.htm&language=en_US).

### Create OAuth Custom Scopes

An external client app can use the OAuth authorization protocol to access protected resources. As part of the protocol, OAuth default scopes fine-tune the app’s permissions to access protected resources in Salesforce. However, these default scopes are insufficient when an external entity hosts the protected resource. In this scenario, Salesforce plays the role of OAuth authentication and authorization provider, but it has little knowledge about the resource it’s protecting. To define an external client app’s permissions to access protected resources hosted by an external entity, create an OAuth custom scope. The custom scope tells the external entity which information the external client app is authorized to access.

These custom scopes are available for the Healthcare APIs:

| Resource             | Method    | Custom Scopes                                                                                            | Description                                               |
| -------------------- | --------- | -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Medication           | GET       | user_medication_read OR user_all_read OR system_all_read                                                 | Allows read access to the Medication resource.            |
|                      | POST, PUT | user_medication_write OR user_all_write OR system_all_write OR system_medication_write                   | Allows write access to the Medication resource.           |
| Condition            | GET       | user_condition_read OR user_all_read OR system_all_read                                                  | Allows read access to the Condition resource.             |
|                      | POST, PUT | user_condition_write OR user_all_write OR system_all_write OR system_condition_write                     | Allows write access to the Condition resource.            |
| AllergyIntolerance   | GET       | user_allergyIntolerance_read OR user_all_read OR system_all_read                                         | Allows read access to the AllergyIntolerance resource.    |
|                      | POST, PUT | user_allergyIntolerance_write OR user_all_write OR system_all_write OR system_allergyIntolerance_write   | Allows write access to the AllergyIntolerance resource.   |
| Procedure            | GET       | user_procedure_read OR user_all_read OR system_all_read                                                  | Allows read access to the Procedure resource.             |
|                      | POST, PUT | user_procedure_write OR user_all_write OR system_all_write OR system_procedure_write                     | Allows write access to the Procedure resource.            |
| Claim                | GET       | system_claim_read OR system_all_read                                                                     | Allows read access to the Claim resource.                 |
|                      | POST, PUT | system_claim_write OR system_all_write                                                                   | Allows write access to the Claim resource.                |
| Patient              | GET       | user_patient_read OR user_all_read OR system_patient_read OR system_all_read                             | Allows read access to the Patient resource.               |
|                      | POST, PUT | user_patient_write OR user_all_write OR system_patient_write OR system_all_write                         | Allows write access to the Patient resource.              |
| Practitioner         | GET       | user_practitioner_read OR user_all_read OR system_practitioner_read OR system_all_read                   | Allows read access to the Practitioner resource.          |
|                      | POST, PUT | user_practitioner_write OR user_all_write OR system_practitioner_write OR system_all_write               | Allows write access to the Practitioner resource.         |
| Practitioner Role    | GET       | user_practitionerRole_read OR user_all_read OR system_practitionerRole_read OR system_all_read           | Allows read access to the Practitioner Role resource.     |
|                      | POST, PUT | user_practitionerRole_write OR user_all_write OR system_practitionerRole_write OR system_all_write       | Allows write access to the Practitioner Role resource.    |
| Organization         | GET       | user_organization_read OR user_all_read OR system_organization_read OR system_all_read                   | Allows read access to the Organization resource.          |
|                      | POST, PUT | user_organization_write OR user_all_read OR system_organization_write OR system_all_write                | Allows write access to the Organization resource.         |
| Encounter            | GET       | user_encounter_read OR user_all_read OR system_encounter_read OR system_all_read                         | Allows read access to the Encounter resource.             |
|                      | POST, PUT | user_encounter_write OR user_all_read OR system_encounter_write OR system_all_write                      | Allows write access to the Encounter resource.            |
| Location             | GET       | user_location_read OR user_all_read OR system_location_read OR system_all_read                           | Allows read access to the Location resource.              |
|                      | POST, PUT | user_location_write OR user_all_read OR system_location_write OR system_all_write                        | Allows write access to the Location resource.             |
| Observation          | GET       | user_observation_read OR user_all_read OR system_observation_read OR system_all_read                     | Allows read access to the Observation resource.           |
|                      | POST, PUT | user_observation_write OR user_all_write OR system_observation_write OR system_all_write                 | Allows write access to the Observation resource.          |
| DiagnosticReport     | GET       | user_diagnosticReport_read OR user_all_read OR system_diagnosticReport_read OR system_all_read           | Allows read access to the DiagnosticReport resource.      |
|                      | POST, PUT | user_diagnosticReport_write OR user_all_write OR system_diagnosticReport_write OR system_all_write       | Allows write access to the DiagnosticReport resource.     |
| ServiceRequest       | GET       | user_serviceRequest_read OR user_all_read OR system_serviceRequest_read OR system_all_read               | Allows read access to the ServiceRequest resource.        |
|                      | POST, PUT | user_serviceRequest_write OR user_all_write OR system_serviceRequest_write OR system_all_write           | Allows write access to the ServiceRequest resource.       |
| Medication Request   | GET       | user_medicationRequest_read OR user_all_read OR system_medicationRequest_read OR system_all_read         | Allows read access to the Medication Request resource.    |
|                      | POST, PUT | user_medicationRequest_write OR user_all_write OR system_medicationRequest_write OR system_all_write     | Allows write access to the Medication Request resource.   |
| Immunization         | GET       | user_immunization_read OR user_all_read OR system_immunization_read OR system_all_read                   | Allows read access to the Immunization resource.          |
|                      | POST, PUT | user_immunization_write OR user_all_write OR system_immunization_write OR system_all_write               | Allows write access to the Immunization resource.         |
| Medication Statement | GET       | user_medicationStatement_read OR user_all_read OR system_medicationStatement_read OR system_all_read     | Allows read access to the Medication Statement resource.  |
|                      | POST, PUT | user_medicationStatement_write OR user_all_write OR system_medicationStatement_write OR system_all_write | Allows write access to the Medication Statement resource. |
| CarePlan             | GET       | user_carePlan_read OR user_all_read OR system_carePlan_read OR system_all_read                           | Allows read access to the CarePlan resource.              |
|                      | POST, PUT | user_carePlan_write OR user_all_write OR system_all_write OR system_carePlan_write                       | Allows write access to the CarePlan resource.             |
| Goal                 | GET       | user_goal_read OR user_all_read OR system_goal_read OR system_all_read                                   | Allows read access to the Goal resource.                  |
|                      | POST, PUT | user_goal_write OR user_all_write OR system_all_write OR system_goal_write                               | Allows write access to the Goal resource.                 |
| RelatedPerson        | GET       | user_relatedPerson_read OR user_all_read OR system_relatedPerson_read OR system_all_read                 | Allows read access to the RelatedPerson resource.         |
|                      | POST, PUT | user_relatedPerson_write OR user_all_write OR system_all_write OR system_relatedPerson_write             | Allows write access to the RelatedPerson resource.        |
| Bundle               | POST      | system_bundle_read OR system_bundle_write                                                                | Allows write access to the Bundle resource.               |
| DocumentReference    | GET       | user_documentReference_read OR user_all_read OR system_documentReference_read OR system_all_read         | Allows read access to the DocumentReference resource.     |
|                      | POST, PUT | user_documentReference_write OR user_all_write OR system_documentReference_write OR system_all_write     | Allows write access to the DocumentReference resource.    |

For instructions on how to create custom scopes in the Salesforce org, see [OAuth Tokens and Scopes](https://help.salesforce.com/s/articleView?id=sf.remoteaccess_oauth_tokens_scopes.htm&type=5) and [Create a OAuth Custom Scope](https://help.salesforce.com/s/articleView?id=remoteaccess_oauth_customscopes_create.htm&type=5&language=en_US) in _Salesforce Help_.

### Assign an OAuth Custom Scope to the External Client App

After you create an OAuth custom scope in your Salesforce org, you can assign it to an external client app to set data-access permissions for the app.  
**Note** - You must assign the _refresh_token_ scope to the external client app.
For detailed instructions, see [Assign an OAuth Custom Scope to an External Client App](https://help.salesforce.com/s/articleView?id=remoteaccess_oauth_customscopes_assign.htm&type=5&language=en_US) in _Salesforce Help_.

## Generate Access Tokens

OAuth authorization flows grant a client app restricted access to REST API resources on a resource server. Each OAuth flow offers a different process for approving access to a client app, but in general the flows consist of three main steps.

1. To initiate an authorization flow, an external client app on behalf of a client app requests access to a REST API resource.
2. In response, an authorizing server grants access tokens to the external client app.
3. A resource server validates these access tokens and approves access to the protected REST API resource.

After reviewing and selecting an OAuth authorization flow, apply it to your external client app. For details about each supported flow, see [OAuth Authorization Flows](https://help.salesforce.com/articleView?id=remoteaccess_oauth_flows.htm&language=en_US) in _Salesforce Help_.

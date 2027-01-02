---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55c739564aa4e4c7428c835cb6bcdbd30e3b2346c41d9f2a17d5c0193d917494
title: Get Started
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/health/guides/get-started.md
canonical_url: https://developer.salesforce.com/docs/industries/health/guide/get-started.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 293f994ac7a698715acaf663fd54b5ca69377e2c6700078775609973a60ccc7c
products:
  - Health
---
# Get Started

Salesforce Healthcare API enables you to securely connect and interact with any system that uses FHIR APIs.

Fast Healthcare Interoperability Resources (FHIR) is a healthcare data standard with an API for representing and exchanging electronic health records (EHR). FHIR is an information network that lets you link data across systems and a communication network that lets you exchange data between systems.

For more details about FHIR, see the latest published version of the [FHIR specification](http://hl7.org/fhir).

## Salesforce Healthcare API Resources

Salesforce Healthcare API includes these resources:

- The [Administration resources](https://developer.salesforce.com/docs/industries/health/references/administration?meta=Summary) include the base data that can be linked with the other modules, such as clinical content, finance, and billing workflow. The Administration resources are:

  - Patient
  - Practitioner
  - PractitionerRole
  - Encounter
  - Organization
  - Location
  - RelatedPerson

- A [Bundle](https://developer.salesforce.com/docs/industries/health/references/bundle?meta=Summary) is a collection of resources that can have an independent existence. For example, you can access bundle resources directly using the RESTful API.

  - We only support Bundle type operations where the Bundle resource type is batch. The batch support is as per the specification.
  - Bundle resource supports interdependencies between the different entries by using a placeholder ID (`urn:uuid:<uuid>`) in the fullUrl and reference.

  The Bundle API supports the execution of interdependent requests based on the relationships between entries. It allows for multi-level dependency, meaning certain requests rely on the successful completion of others. The response time of the API is directly affected by the level of dependencies in a request.

  In cases where a dependent action encounters an error, the API cancels the execution of any requested dependent action and returns an HTTP status reason code 424.

  **_Note:_** You can have up to 30 entries in a single call. Up to 10 of these entries can be read or search requests.

- The [Care Management resources](https://developer.salesforce.com/docs/industries/health/references/care_management?meta=Summary) focus on patient-specific care recommendations based on applicable clinical practice guidelines and care pathways, delivered at the point of care to clinicians and patients. It contains self-maintained patient or care-giver authored plans identifying their goals and an integrated understanding of actions to be taken. The Care Management resources are:

  - CarePlan
  - Goal

- The [Clinical Diagnostics resources](https://developer.salesforce.com/docs/industries/health/references/clinical_diagnostics?meta=Summary) provide an overview and guide to the FHIR content that addresses ordering and reporting of clinical diagnostics including laboratory testing, imaging and genomics. The Clinical Diagnostic resources are:

  - DiagnosticReport
  - DocumentReference
  - Observation

- The [Clinical Summary resources](https://developer.salesforce.com/docs/industries/health/references/clinical_summary?meta=Summary) represent core clinical information for a patient. This information is frequently documented, created, or retrieved by healthcare providers during the course of clinical care. The Clinical Summary resources are:

  - AllergyIntolerance
  - Condition
  - Procedure

- The [Clinical Workflow resources](https://developer.salesforce.com/docs/industries/health/references/clinical_workflow?meta=Summary) focus on the coordination of activities within and across systems. The Clinical Workflow resources are:

  - ServiceRequest
  - MedicationRequest

- The [Forms resources](https://developer.salesforce.com/docs/industries/health/references/questionnaire?meta=Summary) provide a standardized way to retrieve and submit structured questionnaires. This makes it easy to share data across various healthcare workflows, such as clinical documentation, prior authorization, and social determinants of health (SDOH) assessments. The two key resources are:

  - Questionnaire: Defines the structure and content of a questionnaire, including the questions and their possible answers.
  - QuestionnaireResponse: Captures the answers provided by patients or healthcare providers to the questions defined in the Questionnaire.

- The [Medication resources](https://developer.salesforce.com/docs/industries/health/references/medication?meta=Summary) identify and define a medication. Healthcare providers use this information to prescribe, dispense, and administer a medication. They also use it to make statements about medication use. The Medication resources are:
  - Medication
  - Immunization
  - MedicationStatement
- The [Prior Authorization resources](https://developer.salesforce.com/docs/industries/health/references/prior_auth?meta=Summary) authorize the provisioning of products or services to a patient and manage healthcare processes, such as claim inquiry and claim submission.

## Data Center Locations

The Salesforce Healthcare API are currently deployed on these data centers:

- US East
- EU
- CA
- AU

## Use Salesforce Healthcare API

To use Salesforce Healthcare API:

1. [Accept terms and enable access](https://developer.salesforce.com/docs/industries/health/guide/consent.md)
2. [Authorize the client app](https://developer.salesforce.com/docs/industries/health/guide/authorization.md)
3. [Call the API](https://developer.salesforce.com/docs/industries/health/guide/call-the-api.md)

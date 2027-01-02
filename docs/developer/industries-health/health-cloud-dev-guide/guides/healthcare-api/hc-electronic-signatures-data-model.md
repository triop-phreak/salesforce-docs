---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e6e8371537325ef79bf05a05affb32e857653cf9c5d52b66168d14da9fa03cd
title: Electronic Signatures
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-electronic-signatures-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-electronic-signatures-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 426939d8d87d04a181922c65f02a32ad716549310aba8684567b34c0318ec2d8
products:
  - Life Sciences
---

# Electronic Signatures

Manage electronic signatures by using Digital Verifications. Set up signature trails for records or workflows that require users to verify key updates. Define signature details such as the order of designated verifiers and whether designated verifiers belong to a user group or have a specific participant role.

The Digital Verification standard objects are visible to users with the Health Cloud Advanced Therapy Orchestration permission set license and the Health Cloud Advanced Therapy Orchestration permission set. Available in API version 60.0 and later.

To learn more about the standard objects used in this data model, refer [Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_list.htm).

-   **[DigitalVerification](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-digitalverification.md)**  


    Stores information about the verification of a related record. This object is available in API version 60.0 and later.

-   **[DigitalVerificationSetup](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-digitalverificationsetup.md)**  


    Stores information about a digital verification setup, such as the number of signatures needed and the record action that's related to the verification. This object is available in API version 60.0 and later.

-   **[DigitalVerfSetupDetail](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-digitalverfsetupdetail.md)**  


    Stores contextual details of a digital verification setup, such as the user who does the verification, and the messages that display at the time of verification. This object is available in API version 60.0 and later.



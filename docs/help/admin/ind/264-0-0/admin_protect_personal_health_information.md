---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4440d47e0fd431a674225ab5a8b52527e2c499d6c1bd606fb5bbc51d2451ae7
title: Identity Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_protect_personal_health_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_protect_personal_health_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b38519ae22d48137c5d3443e86a64022fca4c52b87b75fd0f65ebcff6411194
description: Verify the identity of a caller before you share any sensitive information with them. Healthcare organizations across the world are required to comply with regulations such as HIPAA that govern protected health information. Failure to comply with these regulations has legal consequences. Organizations must ensure that any person who seeks confidential information first prove their identity and access.
products:
  - Health
release: "264"
---
# Identity Verification

Verify the identity of a caller before you share any sensitive information with them. Healthcare organizations across the world are required to comply with regulations such as HIPAA that govern protected health information. Failure to comply with these regulations has legal consequences. Organizations must ensure that any person who seeks confidential information first prove their identity and access.

The details a person must provide to prove their identity depend upon the business. For example, the call center agent can ask the person to confirm their social security number, birth date, insurance details, or driver’s license number.

The person contacting the call center could be a patient, a parent or guardian if the patient is a minor, the authorized representative of a patient, or a provider. No matter who the caller is, if they want sensitive information, an agent must verify the caller’s identity first. If the inquiry concerns information in the public domain (for example, the location of a hospital), then verification isn’t required.

To use Identity Verification, customize the verification process to meet your specific organizational and legal requirements. Learn more about the verification flow templates so that you can configure the verification screen components according to your requirements.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To make Identity Verification available to Health Cloud users, assign the Industries Service Excellence permission set license.

Identity Verification is built on these objects:

- Identity Verification Process Definition: Represents the definition of the identity verification process.
- Identity Verification Process Detail: Used to configure the search function and set the minimum number of additional verifying questions.
- Identity Verification Process Field: Used to configure the questions or criteria for verifying the identity of a caller.

For detailed setup and configuration steps, see [Identity Verification](https://help.salesforce.com/s/articleView?id=ind.fsc_identity_verification.htm&type=5&language=en_US) in the Common Features Guide.

#### See Also

- [Health Cloud Developer Guide: IdentityVerificationProcDef](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/tooling_api_objects_identityverificationprocdef.htm)
- [Health Cloud Developer Guide: IdentityVerificationProcDtl](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/tooling_api_objects_identityverificationprocdtl.htm)
- [Health Cloud Developer Guide: IdentityVerificationProcFld](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/tooling_api_objects_identityverificationprocfld.htm)
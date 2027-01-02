---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7489ade4b8a0cacb51fb0d9db7cd899951d273e5ad5e5dca83385b79fa4e967b
title: Care Program Enrollments (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-careprogram-enrollment-intro.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-careprogram-enrollment-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e63f2d12937e517561febf39987fb3e2b45ec163d4d5a8cc41edc0d1c641000f
products:
  - Life Sciences
---

# Care Program Enrollments (POST)

Use this API to enroll multiple patients in a care program.

A single API call creates both patient enrollment cards, and enrollee products for all the patients. You can enroll up to 200 patients in a single request.

**important:** Ensure that you have configured required care system field-mapping records for provider, patient, care program, and the product in **Setup** | **Care System Field Mappings**. For more information, see [CareSystemFieldMapping](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-caresystemfieldmapping.md).

**See Also**

- [Care Program Management](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/hc-care-program-data-model.md)
- [Enrollments](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/resources/care-programs/hc-resource-enroll-pantients.md)
- [CareSystemFieldMapping](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-caresystemfieldmapping.md)
- [_Salesforce Help_: Map External Program Fields to Health Cloud](https://help.salesforce.com/articleView?id=admin_config_care_system_field_mappings)

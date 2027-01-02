---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1771e7088b4b1722184353bdc83f1d03644d02af0a9c1807c313786be4013b8
title: Field Mapping for Provider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-provider.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-provider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1554a51ef59ebb10cebf241ef55ebb00f5b085e7320d75ee99c9a9e18930194b
products:
  - Health
---

# Field Mapping for Provider

Fields in the Provider object on the Health Cloud managed package map to the fields in the HealthcareProvider object in the platform. When you plan to migrate data from the Provider object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|Active__c|Checkbox|HealthcareProvider.Status|Dynamic enum|
|RelatedContact__c|Lookup|HealthcareProvider.PractitionerId|Lookup(Contact)|
|EHRPractitioner__c|Lookup|HealthcareProvider|Object|
|RelatedUser__c|Lookup|HealthcareProvider.RelatedUserId|Lookup(User)|


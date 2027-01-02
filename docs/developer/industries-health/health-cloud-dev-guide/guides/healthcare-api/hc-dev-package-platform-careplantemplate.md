---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b5928dc2f9fd062cd75b8e0ac0c34b8b7e2b7e72349d7720711d6dea80b8d8d
title: Field Mapping for CarePlanTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-dev-package-platform-careplantemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-dev-package-platform-careplantemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53bc5e4a814748e4a38851eed018985a7713124b5b8ec2be097158837d422b53
products:
  - Health
---

# Field Mapping for CarePlanTemplate

Fields in the CarePlanTemplate object on the Health Cloud managed package map to the fields in the CarePlanTemplate object in the platform. When you plan to migrate data from the CarePlanTemplate object to the platform data model, refer to the field mapping.

|Package Field API Name|Data Type|Platform Field API Name|Data Type|
|----------------------|---------|-----------------------|---------|
|Active|Checkbox|CarePlanTemplate.Status|Picklist|
|Category|Picklist|N/A|N/A|
|ClonedFrom|Lookup(CarePlanTemplate)|N/A|N/A|
|Description|TextArea|CarePlanTemplate.Description|Long Text Area(32000)|


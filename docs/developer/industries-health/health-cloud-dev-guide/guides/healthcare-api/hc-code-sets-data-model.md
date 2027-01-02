---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cbea8d2fbdfdb9132b4e23b6fbbdf243695149db5fc9060cf79f4c2c99b83807
title: Predecessors to Code Sets and Code Set Bundles in Health Cloud
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-code-sets-data-model.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-code-sets-data-model.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69207c9f02d9e7644771d89c5856742432e137445ee476ade037f35de35b7bd4
products:
  - Health
---

# Predecessors to Code Sets and Code Set Bundles in Health Cloud

Before the Spring ’21 release, the Healthcare Procedure and Healthcare Diagnosis objects stored codes specifically related to procedures and diagnoses. These codes were used for prior-authorization requests and approval processes. Since the Spring’21 release, Health Cloud uses the Code Set and Code Set Bundle objects for this purpose instead.

|Required Editions|
|-----------------|
|Available in: Lightning Experience<br/> Available in: **Enterprise** and **Unlimited** Editions with Health Cloud|

The Code Set and Code Set Bundle objects improve on the old objects by adding support for terminology system information. This added support comes in the form of the Source System and Version fields.

**note:** Objects, flows, and apps that previously used Healthcare Diagnosis and Healthcare Procedure have been or will be extended to support the use of Code Set and Code Set Bundle. Healthcare Diagnosis and Healthcare Procedure are to be gradually phased out with future releases.

-   [HealthCareDiagnosis](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_healthcarediagnosis.htm)

    Represents information related to industry-standard healthcare diagnosis codes. Before the Spring ’21 release, the Healthcare Procedure and Healthcare Diagnosis objects stored codes specifically related to procedures and diagnoses. These codes were used for prior-authorization requests and approval processes. Since the Spring’21 release, Health Cloud uses the Code Set and Code Set Bundle objects for this purpose instead.

-   [HealthCareProcedure](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_healthcareprocedure.htm)

    Represents information related to industry-standard healthcare procedure codes. Before the Spring ’21 release, the Healthcare Procedure and Healthcare Diagnosis objects stored codes specifically related to procedures and diagnoses. These codes were used for prior-authorization requests and approval processes. Since the Spring’21 release, Health Cloud uses the Code Set and Code Set Bundle objects for this purpose instead.



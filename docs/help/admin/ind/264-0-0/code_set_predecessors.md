---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc913c2a280f5908eb7341c83e0d78535e46fd0fec332fa8be1018cb4800049d
title: Predecessors to Code Sets and Code Set Bundles in Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/code_set_predecessors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.code_set_predecessors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1235ba8a9d7b6709172d8defb7ae1fcc8b2e59982b37f13e2279365073da0629
description: Before the Spring ’21 release, the Healthcare Procedure and Healthcare Diagnosis objects stored codes specifically related to procedures and diagnoses. These codes were used for prior-authorization requests and approval processes. Since the Spring’21 release, Health Cloud uses the Code Set and Code Set Bundle objects for this purpose instead.
products:
  - Health
release: "264"
---
# Predecessors to Code Sets and Code Set Bundles in Health Cloud

Before the Spring ’21 release, the Healthcare Procedure and Healthcare Diagnosis objects stored codes specifically related to procedures and diagnoses. These codes were used for prior-authorization requests and approval processes. Since the Spring’21 release, Health Cloud uses the Code Set and Code Set Bundle objects for this purpose instead.

The Code Set and Code Set Bundle objects improve on the old objects by adding support for terminology system information. This added support comes in the form of the Source System and Version fields.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Objects, flows, and apps that previously used Healthcare Diagnosis and Healthcare Procedure have been or will be extended to support the use of Code Set and Code Set Bundle. Healthcare Diagnosis and Healthcare Procedure are to be gradually phased out with future releases.

#### See Also

- [_Salesforce Developer Guide:_HealthCareProcedure](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_healthcareprocedure.htm)
- [_Salesforce Developer Guide:_ HealthCareDiagnosis](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects_healthcarediagnosis.htm)
- [_Salesforce Developer Guide:_ CodeSet](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_CodeSet.htm)
- [_Salesforce Developer Guide:_CodeSetBundle](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_r4_api_objects_CodeSetBundle.htm)
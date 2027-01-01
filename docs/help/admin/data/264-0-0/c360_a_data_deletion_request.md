---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db830b155aeeef6b88d8c619526a2cad3bc53d8598ccd316d55a54fcf6097a68
title: Requesting Data Deletion or Right to Be Forgotten
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_deletion_request.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_deletion_request.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d4ec52a829ec2d1e9228d1d8fe3fc408d4a9de7673ebc8b159c97cd4c49ab25
description: Learn more about how to submit Data Deletion requests in Data 360.
products:
  - Data 360
release: "264"
---
# Requesting Data Deletion or Right to Be Forgotten

Learn more about how to submit Data Deletion requests in Data 360.

You can submit Data Deletion requests of individual data profiles in Data 360. All requests must be submitted using the Consent API.

A Data Deletion request deletes the specified individual's record from the Individual data model object (DMO) and the individual's related records from the DMOs that are directly related to the Individual DMO through the individual's ID, such as Contact Point Address, Contact Point Email, and Contact Point Phone. The request also deletes the individual's records from the data lake objects (DLOs) mapped to these DMOs and from related calculated insights.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_warning.png)

Warning A Data Deletion request removes only the records linked to the individual through the individual's ID. The request doesn't delete records from DMOs that aren't directly related to the Individual DMO through the individual's ID, or data stored in unrelated DMOs.

Data deletion, while not processed immediately, typically occurs within hours. This time can increase based on the number of records that need to be deleted.

Deletion requests are reprocessed after 30, 60, and 90 days to delete any added data and to verify full deletion.

You must submit data deletion requests in every connected system and Salesforce cloud.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example

The example below shows the deletion behavior among many DLOs, wherein only specific ones are impacted by the deletion request. For instance, matching records from DLO 2 are deleted because it’s mapped directly to the Individual DMO, and matching records from DLO 4 and DLO 7 are deleted because they’re mapped to the Contact Point Address DMO. Matching records from the other DLOs aren’t deleted because they’re not mapped to either the Individual DMO or the Contact Point Address DMO. ![Entity relationship diagram with objects highlighted that would be deleted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/c360_a_data_deletion_request_example.png)

#### See Also

- [_Salesforce Developer_: Use the Consent API with Data 360](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_consent_cdp_params.htm)
- [_Salesforce Help_: Customer 360 Data Model: Individual and Contact Points](https://help.salesforce.com/s/articleView?id=data.c360_a_cloud_information_model_individual_and_contact_points.htm&release=264.0.0&type=5 "When using the Customer 360 Data Model, Data 360 prepares a list of Salesforce-published objects, fields, metadata, and relationships to ensure consistency across applications and business processes. Individual and contact point objects are important concepts for successful and complete data streams.")
- [_Salesforce Help_: Data Model Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&release=264.0.0&type=5 "Create, view, and manage data model objects (DMOs). DMOs are fundamental to Data 360. Familiarize yourself with the definitions, concepts, and resources related to DMOs before creating or working with them.")
- [_Salesforce Help_: Data Deletion for Data 360](https://help.salesforce.com/s/articleView?id=xcloud.data_deletion_c360_audiences.htm&type=5&language=en_US)
- [_Salesforce Help_: Data Subject Rights Request](https://help.salesforce.com/s/articleView?id=data.c360_a_data_subject_rights_request.htm&release=264.0.0&type=5 "Learn more about how to submit Data Subject Rights requests in Data 360.")
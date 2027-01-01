---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3838ae4fc4d6143ef9b907b5653929772cbda4ae082ac3a03f2f4bbc37904138
title: Add Picklist Values to Education Cloud Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_add_picklist_values_to_education_cloud_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_add_picklist_values_to_education_cloud_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddd9d9aae361cda902b38e191079024028410a8c57fdff1166397e65550b921a
description: Ensure that the picklist values in the source object fields are available in the target (Education Cloud) object fields. If the picklist values aren't available, add the missing values manually.
products:
  - Education
release: "264"
---
# Add Picklist Values to Education Cloud Fields

Ensure that the picklist values in the source object fields are available in the target (Education Cloud) object fields. If the picklist values aren't available, add the missing values manually.

Add these standard picklist values:

| Domain & Cluster | Target Object API Name | Field API Name | Picklist Value |
| --- | --- | --- | --- |
| Domain 1 cluster 2 | PersonLanguage | SpeakingProficiencyLevel | None |
| Domain 1 cluster 2 | PersonLanguage | WritingProficiencyLevel | None |
| Domain 7 cluster 2 | Service Appointment | Status Category: Scheduled | Attending |

SEE ALSO:

- [Add or Edit Picklist Values](https://help.salesforce.com/s/articleView?id=platform.updating_picklists.htm&language=en_US)
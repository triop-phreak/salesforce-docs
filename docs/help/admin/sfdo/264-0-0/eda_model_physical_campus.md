---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca2b2eada6d715ec8180f1f7ba629cc5cfeda30a67f0af0d7c7516f7e4108398
title: Model Your Physical Campus
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_model_physical_campus.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_model_physical_campus.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0ce363f9bc0f715fe8ef14644cff7b1890d3476c59192d1e595003832808875
description: Use the Facility object to model data about buildings, lab facilities, dormitories, sports facilities, and other property assets.
products:
  - Education
release: "264"
---
# Model Your Physical Campus

Use the Facility object to model data about buildings, lab facilities, dormitories, sports facilities, and other property assets.

- **[Model Your Physical Campus](https://help.salesforce.com/s/articleView?id=sfdo.eda_model_physical_campus.htm&release=264.0.0&type=5)**  
    Use the Facility object along with related objects to track data.

## Model Your Physical Campus

Use the Facility object along with related objects to track data.

Example data that you can track:

- The property type and capacity.
- The building (parent Facility) that a classroom is located within.
- The department (Account) responsible for a Facility.
- The staff or faculty member (Contact) who's a Facility's primary contact.
- The student (Contact) who is assigned to a dorm room.
- A class location (Course Offering).
- A class location that varies by day of the week (Course Offering Schedule).

Consider this example of a partial list of Facility records for the Connected University campus.

   
| Facility Name | Facility Type | Parent Facility | Account |
| --- | --- | --- | --- |
| Corporation Yard | Building | None | Physical Plant Department |
| Ginsburg Hall | Building | None | School of Law |
| Ginsburg Auditorium A | Lecture Hall | Ginsburg Hall | School of Law |
| Ginsburg Auditorium B | Lecture Hall | Ginsburg Hall | School of Law |
| Ginsburg Library | Library | Ginsburg Hall | School of Law |
| South Campus Annex | Building | None | Office of Research and Innovation |
| Recreational Sports Facility | Gymnasium | None | Office of Real Estate and Facilities |
| RSF Pool | Gymnasium | Recreational Sports Facility | Office of Real Estate and Facilities |
| Student Union | Building | None | Office of Real Estate and Facilities |

Notice that Facility records can be organized in a hierarchy, so that you can define in detail how property assets are related, such as a Facility record under a parent Facility record. For example, the RSF Pool is part of the larger Recreational Sports Facility complex, which is administered by the Office of Real Estate and Facilities.

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/edu_model_facility.png)
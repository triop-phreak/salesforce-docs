---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd0c948f6d7ac1539738f9a068adf45987a0f0c26cb4904c6858bd8dff5b1428
title: Prerequisites for Individual Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_prerequisites_for_individual_enrollment_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_prerequisites_for_individual_enrollment_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 260d752e35e59d8e25b522ab39f6da3c3c6026e794ca0b45cbc622f90cfb50a1
description: Here are a few mandatory steps to be performed to enable individual enrollment for customers.
products:
  - Insurance
release: "264"
---
# Prerequisites for Individual Enrollment

Here are a few mandatory steps to be performed to enable individual enrollment for customers.

- Create a Person Accounts or Person Contacts for all primary members for whom you want to enable Individual Enrollment.
- Create Portal Users for all primary members for whom you want to enable Individual Enrollment.
- Enable permission or sharing settings for member-level record access for group census members and group census member plans.
- Enable calculation of member-level premium.
    - You must configure the expression set to populate the member-level premium amount in the **memberPremium** field, and select the **Include in Output** checkbox.
    - You must set the `isSaveMemberPremium` input parameter to `true` for the `InsEnrollmentServiceStd.getRatedGroupProducts` service and `InsEnrollmentServiceStd.enrollfamily` services.
- Ensure your **Rating Procedure Type** field of your product is set to **Expression Set**, and **Rating Procedure Name** field is set to the name of the Expression Set.
- Associate the Data Mapper bundle to the rating fact product. The Data Mapper must be **OmniDataTransform** type, which is Omnistudio on core object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note If you are using a Data Mapper from managed package, use the
    
    [migration tool](https://help.salesforce.com/s/articleView?id=sf.os_migrate_get_ready_authenticate_the_salesforce_command_line.htm&type=5&language=en_US)
    
    to migrate the packaged version Data Mapper to the Omnistudio on core Data Mapper.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc08429a66e460e69cf044c94bc52c827a617da45435fea71fa56031cb3f347f
title: Update the Information of the Census Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_update_member_information.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_update_member_information.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b247f8dd43e3145c9ceb0c7251f2ef224e9beb040477b889cf7dc6f5bbe9aa7a
description: You can update personal information, plan, and coverage selections of any member in the census during bulk enrollment.
products:
  - Insurance
release: "264"
---
# Update the Information of the Census Member

You can update personal information, plan, and coverage selections of any member in the census during bulk enrollment.

You can choose the fields to appear in the Personal Information section when you add a member or update the member information.

The `CensusMemberAddEdit` fieldset is shipped out-of-the-box. If you use this field set, then the fields from the `GroupCensusMember` entity that are present in the `CensusMemberAddEdit` fieldset appear in the Personal Information section when you add or edit a member.

![Field Sets and fields in Group Census Member entity](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/c/customize_fields.png)

You can create your own custom field set, but you must include First Name, Last Name, Email, and Relationship to Primary Member fields.

1. Click the action menu for any member and select **Edit Member**.
2. Review member information, plans, and coverage selections.
3. Save changes and click **Enroll**.
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f57092329ad1ef0519ce2014dac3e5ff0e7231d8eaa2ce14694de77426d6f24b
title: Configure the Salesforce Flow for Individual Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_configure_the_salesforce_flow_for_individual_enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_configure_the_salesforce_flow_for_individual_enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 607afc1c63517fce10247e8e22a19da229c78f505691c833e7a51b197f4975b1
description: Use this flow to enable group census members to enroll themselves and their dependents into the selected plans.
products:
  - Insurance
release: "264"
---
# Configure the Salesforce Flow for Individual Enrollment

Use this flow to enable group census members to enroll themselves and their dependents into the selected plans.

To enable individual enrollment for a customer community user in an org where Person Account isn't enabled and Person Contacts is used to identify the policy owner, the contact ownership must be updated to account owner. You must set up a trigger on Contact before the Insert event. To learn how, see [Assign roles to account owner users](https://salesforce.stackexchange.com/questions/368108/portal-user-cannot-edit-own-account-and-cannot-create-new-contacts-portal-users/368109).

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip Create a separate clone of the Enrollment\_Flow template for individual enrollment.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note After you configure the flow, remove the Create User Invocable action.
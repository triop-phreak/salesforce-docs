---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31e7ac513fd110c96a5de596ce81b46716a650589e7ab35da7c64a03ddfbf09c
title: Customize the Generate Census Rating Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_customize_the_generate_census_rating_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_customize_the_generate_census_rating_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f3b6e326c8a393b0338608c09418d1730b8793b4681f237b5798c053a157959
description: To use the Generate Census Rating flow for large group quoting, add the fields you use for rating to action elements.
products:
  - Insurance
release: "264"
---
# Customize the Generate Census Rating Flow

To use the Generate Census Rating flow for large group quoting, add the fields you use for rating to action elements.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Open the flow that you made by configuring the Generate Census Rating flow template.
    
    This flow is used to rate one family (the family of one groupCensusMemberId).
3. Edit the Get Group Census Member Family action. In the Select Group Census Member Fields to Store in Variable list, add fields from the Group Census Member object that you use for rating.
    
    For example, if your Rating Expression Set uses the **Gender** and **Age** of a member, add the **Gender** and **Birthdate** fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note Don’t remove the GroupClassId, RelationshipToPrimaryMember, and PrimaryGroupCensusMemberId fields from the list.
4. Edit the Get Account action. In the Select Account Fields to Store in Variable list, add fields from the Account object that you use for rating.
5. Edit the Get Group Census action. In the Select Group Census Fields to Store in Variable list, add fields from the Group Census object that you use for rating.
6. Save and activate your flow.
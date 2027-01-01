---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e0d42126227738589c427d47915a732cb3632e41577d83660f034e2ec4b9474
title: Get a Quick View of a Member’s Profile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_get_a_quick_view_of_a_members_primary_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_get_a_quick_view_of_a_members_primary_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1012881f6c74952ad7f1add623f795a44f1397158137abd957f12da1230f1714
description: Customer service representatives can view an insurance customer’s profile details, such as the customer’s name, address, profile picture, and the related tags on the Insurance Agent Console.
products:
  - Insurance
release: "264"
---
# Get a Quick View of a Member’s Profile

Customer service representatives can view an insurance customer’s profile details, such as the customer’s name, address, profile picture, and the related tags on the Insurance Agent Console.

**Where**: This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed.

**Who**: The Profile card is available to users who are assigned the Industry Service Excellence permission set and the FSC permission set.

**Why**: Customer Service Representatives can better connect with the customers during service interactions. For example, a related tag can show the upcoming birthday of the customer or highlight the customer's high net worth.

**How**: If the Profile card is missing from your Insurance Agent Console, click **Setup** and select **Edit Page**. Add the FlexCard component to the page layout. From FlexCard Name, select OrganicINSISEProfileCard. Save and activate the page layout. To customize the profile card, clone the card in OmniStudio, and then modify the card.

## See Also

- [View Profile Card](https://help.salesforce.com/s/articleView?id=ind.insurance_view_profile_card.htm&release=264.0.0&type=5 "Customer service representatives can view an insurance customer’s basic information on the Profile Card.")
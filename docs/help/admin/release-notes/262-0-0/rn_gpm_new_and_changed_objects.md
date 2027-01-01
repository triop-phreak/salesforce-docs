---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b2634a7db77ba7be5957dda23fa6dcf8a66751ece67bf1ec46949ac032a71903
title: New and Changed Objects in Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_gpm_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_gpm_new_and_changed_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c8a77a0ecb2128c1131f549ecb75e28334670bd898fd15900d26ef751c28b8d3
description: Do more with the new and updated Global Promotion Management objects
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects in Global Promotions Management

Do more with the new and updated Global Promotion Management objects

## New Objects

Create a business limit

Use the new BusinessLimitSpecification object.

Track the usage of a business limit

Use the new BusinessLimitTracker object.

Reserve a portion of a business limit

Use the new BusinessLimitPendingTransaction object.

Manage promotion budgets

Use the Budget object.

## Changed Objects

Enroll customer in a promotion

Use the IsPartyEnrolled field on the existing PromotionPartyUsage object.

Specify start and end dates for promotion enrollment

Use the new EnrollmentEffectiveDate and EnrollmentExpirationDate fields on the existing PromotionPartyUsage object.
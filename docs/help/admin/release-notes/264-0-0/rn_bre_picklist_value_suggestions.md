---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cdf21fdadc58cc243a715644efb15e242ab66bda02d6a41086e1a0ee8e7ca85c
title: Reduce Errors in Expression Set Conditions with Picklist Value Suggestions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_bre_picklist_value_suggestions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_bre_picklist_value_suggestions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 43b792e9b5341ca4c24f69274a779c142f51800844342940c164c3681f161d6a
description: Select from a dropdown of valid values in the Expression Set Builder when you write a List Filter condition on a picklist-type context variable instead of manually entering it. Use type-ahead search to quickly find a value in a long list, and get an immediate warning if you enter values that the picklist doesn't allow.
products:
  - Cross Cloud
release: "264"
---
# Reduce Errors in Expression Set Conditions with Picklist Value Suggestions

Select from a dropdown of valid values in the Expression Set Builder when you write a List Filter condition on a picklist-type context variable instead of manually entering it. Use type-ahead search to quickly find a value in a long list, and get an immediate warning if you enter values that the picklist doesn't allow.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where Business Rules Engine and Context Service are enabled.

**How:** In Expression Set Builder, add or edit a List Filter condition and select a picklist-type context variable. Expression Set Builder loads the field's valid values into a dropdown.
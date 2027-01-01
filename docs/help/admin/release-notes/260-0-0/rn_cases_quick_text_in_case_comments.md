---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f39f397b6910f2414e72f3f3cee28d5bda150e4cbbffc2b4b25a57dac19da333
title: Use Quick Text in Case Comments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_cases_quick_text_in_case_comments.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cases_quick_text_in_case_comments.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e1b193ccb99961085b4c614017787b2afa1781eeadaf064095fd987fc7f7f35b
description: With Quick Text, reps can quickly add predefined text snippets, including dynamic merge fields to Case Comments. Quick Text standardizes internal and external communication, keeps notes consistent, and saves time by reducing repetitive manual typing.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Use Quick Text in Case Comments

With Quick Text, reps can quickly add predefined text snippets, including dynamic merge fields to Case Comments. Quick Text standardizes internal and external communication, keeps notes consistent, and saves time by reducing repetitive manual typing.

**Where:** This change applies to Lightning Experience in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions.

**Why:** This capability extends the efficiency and standardization benefits of Quick Text to internal collaboration tools along with external tools. Admins create and store Quick Text messages in shared folders. Reps can insert these messages which can contain dynamic merge fields, like Contact.FirstName that are automatically replaced with data based on the related case contact.

**How:** From Setup, in the Quick Find box, enter and select Quick Text Settings. Turn on Quick Text on the Quick Text Settings page. For Case Comments, admin must also turn on the **Rich Text for Case Comments** org preference in Support Settings. Your reps can access Quick Text by using the insert button or the Quick Text icon in the Case Comments editor.

#### See Also

- [_Salesforce Help:_ Standardize Responses with Quick Text](https://help.salesforce.com/s/articleView?id=service.quick_text_setting_up.htm&type=5&language=en_US)
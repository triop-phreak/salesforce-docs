---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4073707f7137bf0f605c2bd7360960faaee0712bbb2f46f513c770613ab2444e
title: Business Unit FAQs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_o_business_units_faqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_o_business_units_faqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d8b0c77058ffd3cff748da829a30ae840f436390ccf2109941279cf4383895e
description: Find answers to frequently asked questions about Business Units, including issues related to user roles, service visibility, and plan limitations.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Business Unit FAQs

Find answers to frequently asked questions about Business Units, including issues related to user roles, service visibility, and plan limitations.

## Why is the Master Admin not showing in any of my Business Units?

Master Admin can access everything in your account, as such, they cannot be members of specific Business Units.

## Why can’t a User see any Services?

Check that they are a member of at least one Business Unit containing at least one Service. If the user is a member of a Business Unit, the user may not see a service that is marked as containing production data if his or her role is ‘Developer’.

## Why can’t a User see a specific Service?

Check that they are included as a member of the Business Unit(s) containing the Services you wish them to see. If the User is a member of a Business Unit, the user may not see a Service that is marked as containing production data if his or her role is ‘Developer’.

## Why Can’t I find a User when trying to add them to a Business Unit?

They may already be a member of this Business Unit or the user does not exist in your account.

## Why Can’t I see the ‘Account Settings’ page?

Only the Master Admin and Admins can access the ‘Account Settings’ page. If a user is an Admin of at least one Business Unit, he will be able to access the ‘Account Settings’ page.

## Why Can’t I see the entire Job history?

Each user will only see the Job history for Services the user is allowed to view Business Units of which they are a member.

## Why are Services missing in the dropdown when trying to Compare/Find/Replicate?

Each user will only see Services they are allowed to view under Business Units of which they are a member. For example, a Developer user role will not see a service containing production data.

## Why can't I add more than the default Business Unit?

Business Units are part of the Unlimited and above plans. If you are on a plan such as Trial or Enterprise, the maximum amount of Business Units is set to 1.
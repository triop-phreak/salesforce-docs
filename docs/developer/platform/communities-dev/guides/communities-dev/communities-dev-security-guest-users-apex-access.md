---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85200bf770fecc1521594d0e7fb04a5a4a69eb2d09ea40a713dc9889590ba1d3
title: Limit Access to Apex Classes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-security-guest-users-apex-access.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-security-guest-users-apex-access.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a42113f362089fc9824085d80a1c5600bf0fd221de0d451373a2c4a3f04093df
products:
  - Experiences
---

# Limit Access to Apex Classes

Allow guest and external users access to only those classes that they must call.

If an Apex class contains publicly exposed methods, such as methods using `@InvocableMethod`, `@AuraEnabled`, `@RestResource`, or `webservice`, then guest and external users can invoke these methods with arbitrary parameters. But they must have permission to execute the Apex class. We recommend limiting Apex class access to users with specific permission sets or profiles. Allowing guest and external users full access to Apex classes isn’t secure. Think carefully about which users must call which Apex classes, create permission sets for these roles, and enable the Apex class for the required permission sets.


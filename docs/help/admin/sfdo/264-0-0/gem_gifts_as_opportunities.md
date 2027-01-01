---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc7be715470feb64558aa99cf65d4c7903333174a936f46f0c84b0fd498e3e0c
title: Gifts as Opportunities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gem_gifts_as_opportunities.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gem_gifts_as_opportunities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3e69e8cb9d3a556f67e633f36b05a36dd45dac695fe94a4dfe7d0b708dc2bdf
description: Learn how GEM uses Opportunity records to track gifts.
products:
  - Nonprofit
release: "264"
---
# Gifts as Opportunities

Learn how GEM uses Opportunity records to track gifts.

A gift is any item of value (cash, stock, or other item) that a donor gives, pledges, or promises to your organization. Remember, in Salesforce, we use Opportunity records to track gifts. Any gift created through Single Gift Entry or the Gift Entry tool results in a new Opportunity record, along with the related records to track payment and allocation information.

GEM installs a number of Opportunity record types. A gift Opportunity created through Single Gift Entry always defaults to the Donation record type, **so make sure that you don't delete or rename this record type**. Other than this important caveat, the record type you choose for a gift has little impact. What matters is how you enter the gift, and the records to which it’s associated. For example, you can create a gift from an individual by associating it with a Contact, and you can create a household or organization gift by associating it with an Account.
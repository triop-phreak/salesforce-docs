---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df0e13c9ba28bf099bbe23eb6be0c553d068b8b56b235d689089702149a2671f
title: Deployment Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/deployment-guide/deployment-considerations.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fb50020a5443bfff5632abc23e649e5edf89f52eb353b24a077437168569d61
products:
  - Revenue Cloud
---

# Deployment Considerations

In any deployment scenario, you must understand all dependencies and prerequisites related to your planned changes.

Here's a list of things to consider and plan for.

Key considerations include:

-   What’s the sequence followed for object deployment? What dependencies exist on related objects?
-   Do your objects have Draft, Active, or Inactive states?
-   Does activation occur through an API or by simply setting a boolean field (active flag)?
-   Are there special fields to consider, such as text fields with embedded IDs, JSON, or fields populated via triggers?
-   Are there fields or objects that represent unique or sequential data that must be preserved in the target org?
-   How would you handle system settings between the orgs? For example, making sure that a feature toggle is turned off in the target org so that automation doesn't start executing when you insert data from your source org.
-   What's the impact of versioning on your deployment? For example, schema, app, or API versions.

**note:** For detailed information about these deployment considerations, see [Additional Deployment Information](https://developer.salesforce.com/docs/revenue/revenue-management/guide/deployment-appendix-c.md).


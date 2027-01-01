---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed553fbcea9fa4760867d7c49d957d4ae699d4f963a557c7ff9bf8ae138bfb2a
title: Days Available
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_days_available.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_days_available.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9dce16eeab79228890719cd9f6668cec282dbc81a9f2237db3872b71cd7bcf17
description: Days Available is a product attribute representing the time since B2C Commerce created the item.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Days Available

Days Available is a product attribute representing the time since B2C Commerce created the item.

B2C Commerce calculates the attribute based on the current date and availableDate of the product. If an availableDate isn't imported, the creationDate of the product in B2C Commerce is automatically determined and used instead. It isn't based on when the product went online or became available. Days Available is a global attribute, so its value is the same across all B2C Commerce sites that share products.

Days Available:

- B2C Commerce computes this value in real time (see the following calculation instructions)
- Cannot be imported or exported
- Isn’t staged, so its value is specific to an instance
- Doesn’t require any special handling for base products or product sets. B2C Commerce calculates Days Available for a product base product based on the availableDate or creationDate of the base product record. Product sets are similarly handled.

If a product (p) has an available date, then the days available of the product is equal to the current date minus the available date.

```
DaysAvailable(p) = Current Date - Available Date(p)
```

If product (p) doesn't have an available date, then the days available of the product is equal to the current date minus the creation date.

```
DaysAvailable(p) = Current Date - Creation Date(p)
```

Available Date Example

- Available Date: 08/05/2008
- Creation Date: 08/04/2008
- Current Date: 08/25/2008

Days Available in days: 20

Days Available in hours: 480

No Available Date Example

- Available Date: n/a
- Creation Date: 08/04/2008
- Current Date: 08/25/2008

Days Available in days: 21

Days Available in hours: 504
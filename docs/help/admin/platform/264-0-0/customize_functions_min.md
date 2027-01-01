---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a6ffca50ebe0dfb029150ce800e7ed55eb22e5fd8348443bacd4de408a58a43
title: MIN
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_functions_min.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_functions_min.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dab80d97b9ec70dea05e0e874cf82afc0d38cc696db923d46005e157cd782c5
description: Returns the lowest number from a list of numbers.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# MIN

Returns the lowest number from a list of numbers.

## Use

`MIN(number, number,...)` and replace number with the fields or expressions from which you want to retrieve the lowest number.

![401k Matching Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

401k Matching Example

```
MIN(250, Contribution__c /2)
```

This example formula determines which amount to provide in employee 401K matching based on a matching program of half of the employee's contribution or $250, whichever is less. It assumes you have a custom currency field for Contribution.

![Bonus Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Bonus Example

```
MIN(Gross__c * Bonus_Percent__c, ​
  Performance__c / Number_of_Employees__c)
```

This example determines an employee's bonus amount based on the smallest of two amounts: the employee's gross times bonus percent or an equally divided amount of the company's performance amount among all employees. It assumes you have a custom number field for Number of Employees, a custom percent field for Bonus Percent, and currency custom fields for the employee's Gross and company's Performance.
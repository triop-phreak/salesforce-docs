---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a31c2b68dcf2b8ae7f8023eaa44293c470fe3a809d41bfc6aa15c69240b9baff
title: Get Work Type Groups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc6-get-work-type-groups.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc6-get-work-type-groups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2abd3aeba89fe5bb95963da55f1b3eebe5fe3b1844a3ed9f8cb1322313a7f3b
products:
  - Scheduler
---

# Get Work Type Groups

After authentication, you need to show the work type groups for the user to select. A work type group represents a general appointment category or topic, such as a home loan or investment.

Create a page in your app where you can show the work type groups from your org. Use the `Query()` method on the WorkTypeGroup object to retrieve a list of work type groups.

**Sample Request**

This sample REST API call uses the `Query()` request to retrieve work type groups. For more information, see [Execute a SOQL Query](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/dome_query.htm).

```nolang
https://yourInstance.salesforce.com/services/data/vXX.X/query/?q=SELECT+Id,+Name+From+WorkTypeGroup
+Where+isActive+=+true+ORDER+BY+NAME
```

You can use the `toLabel` method to translate the SOQL query results in the language of the user. For more information, see [Translate SOQL Query Results](https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/salesforce-scheduler-soql-select-tolabel.md).

**Sample Response**

The request returns the available work type groups from your org.

```nolang
{
  "totalSize": 6,
  "done": true,
  "records": [
    {
      "attributes": {
        "type": "WorkTypeGroup",
        "url": "/services/data/vXX.X/sobjects/WorkTypeGroup/0VSB0000000L6XeOAK"
      },
      "Id": "0VSB0000000L6XeOAK",
      "Name": "General Banking Group"
    },
    {
      "attributes": {
        "type": "WorkTypeGroup",
        "url": "/services/data/vXX.X/sobjects/WorkTypeGroup/0VSB0000000L6XyOAK"
      },
      "Id": "0VSB0000000L6XyOAK",
      "Name": "Insurance Management"
    },
    {
      "attributes": {
        "type": "WorkTypeGroup",
        "url": "/services/data/vXX.X/sobjects/WorkTypeGroup/0VSB0000000L71HOAS"
      },
      "Id": "0VSB0000000L71HOAS",
      "Name": "Investments"
    },
    {
      "attributes": {
        "type": "WorkTypeGroup",
        "url": "/services/data/vXX.X/sobjects/WorkTypeGroup/0VSB0000000L6Y3OAK"
      },
      "Id": "0VSB0000000L6Y3OAK",
      "Name": "Loan Planning"
    },
    {
      "attributes": {
        "type": "WorkTypeGroup",
        "url": "/services/data/vXX.X/sobjects/WorkTypeGroup/0VSB0000000TbhWOAS"
      },
      "Id": "0VSB0000000TbhWOAS",
      "Name": "LSConcurrent Work Type Group"
    },
    {
      "attributes": {
        "type": "WorkTypeGroup",
        "url": "/services/data/vXX.X/sobjects/WorkTypeGroup/0VSB0000000L6Y4OAK"
      },
      "Id": "0VSB0000000L6Y4OAK",
      "Name": "Wealth Planning"
    }
  ]
}
```

Parse the JSON response, and display the work type groups on a page in your app so that users can select a work type group for the appointment. Here’s how that page can look.

![A representation of the Select Work Type Group screen.](https://developer.salesforce.com/media/salesforce-scheduler-dev-guide/concurrent-workTypeGroups.png)

On the next page in your app, you can provide users an option to search for service territories.


---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 369730a1a80e2c8e3a59810703d1c6b117db690588b574b60b1582a995513009
title: Get Work Type Groups
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/build-custom-apps/usecase11/uc11-get-work-type-groups.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc11-get-work-type-groups.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe99f626e1205cdfd4ae49e9566b77a8ce8e1506f06c7751e7a948ab626a0169
products:
  - Scheduler
---

# Get Work Type Groups

A work type group represents a general appointment category or topic, such as a home loan or investment. Show your users your work type groupson the landing page of your app by retrieving the list of work type groups from your Salesforce instance. Your users can select a work type group from the list while booking appointments.

1.  Create a page to show your work type groups.

2.  To retrieve the list of work type groups from your Salesforce instance, use the `Query()` request on the `WorkTypeGroup` object.

    **Sample Request**

    ```nolang
    https://YOUR_INSTANCE.salesforce.com/services/data/v68.0/query/?q=
    SELECT+Id,+Name+From+WorkTypeGroup+Where+isActive+=+true+ORDER+BY+NAME
    ```

    Where `YOUR_INSTANCE` is a variable.

    **Sample Response**

    The request returns the work type group records.

    ```nolang
    {
      "totalSize": 13,
      "done": true,
      "records": [
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS700000009NdOAI"
          },
          "Id": "0VSS700000009NdOAI",
          "Name": "Create Account"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS700000009YmOAI"
          },
          "Id": "0VSS700000009YmOAI",
          "Name": "Parent 1"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS70000004DuiOAE"
          },
          "Id": "0VSS70000004DuiOAE",
          "Name": "Parent topic Create"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS700000009YwOAI"
          },
          "Id": "0VSS700000009YwOAI",
          "Name": "test"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS700000009Z1OAI"
          },
          "Id": "0VSS700000009Z1OAI",
          "Name": "test 32"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS70000004DunOAE"
          },
          "Id": "0VSS70000004DunOAE",
          "Name": "test 32"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS700000009ZaOAI"
          },
          "Id": "0VSS700000009ZaOAI",
          "Name": "Virtual WTG"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS70000004DvWOAU"
          },
          "Id": "0VSS70000004DvWOAU",
          "Name": "WorkTypeGrp1"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS700000009TvOAI"
          },
          "Id": "0VSS700000009TvOAI",
          "Name": "Work_Type_Group_48368"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS700000009TqOAI"
          },
          "Id": "0VSS700000009TqOAI",
          "Name": "Work_Type_Group_67304"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS700000009ZVOAY"
          },
          "Id": "0VSS700000009ZVOAY",
          "Name": "Work_Type_Group_96227"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS700000009O7OAI"
          },
          "Id": "0VSS700000009O7OAI",
          "Name": "WTG Block Time"
        },
        {
          "attributes": {
            "type": "WorkTypeGroup",
            "url": "/services/data/v56.0/sobjects/WorkTypeGroup/0VSS700000009Z6OAI"
          },
          "Id": "0VSS700000009Z6OAI",
          "Name": "ytre"
        }
      ]
    }
    ```

3.  Parse the JSON response, and display the work type groups on a page that you created. Your users can select a work type group for the appointment.



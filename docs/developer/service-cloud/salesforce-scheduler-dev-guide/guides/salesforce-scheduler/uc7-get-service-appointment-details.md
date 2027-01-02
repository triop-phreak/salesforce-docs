---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56ebe79c20425f4345ff20d8ee536750d93d8143b44281b2ebacb3b37a5aaf8b
title: Get Service Appointment Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/salesforce-scheduler-dev-guide/guides/salesforce-scheduler/uc7-get-service-appointment-details.md
canonical_url: https://developer.salesforce.com/docs/service/salesforce-scheduler-dev-guide/guide/uc7-get-service-appointment-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53c7da9469c5849e081e3c0c6222b5ea064ee9f6ecda5abb595fff50881fc4c1
products:
  - Scheduler
---

# Get Service Appointment Details

A service appointment represents an appointment booked through Salesforce Scheduler. Use the GET method on the Service Appointment object to fetch the details of a service appointment record.

Create a page where you can show the details of a multi-resource service appointment record that the user selects.

**Sample Request**

Here’s a sample GET request to retrieve the service appointment details.

```nolang
https://YOUR_INSTANCE.salesforce.com/services/data/vXX.X/query/?q=SELECT+Id,SchedEndTime,SchedStartTime,ServiceTerritoryId,WorkTypeId+FROM+ServiceAppointment+WHERE+id+=+'08pB0000000aJKhIAM'
```

Where `YOUR_INSTANCE` is a variable.

**Sample Response**

The method returns the service appointment details.

```nolang
{
  "totalSize" : 1,
  "done" : true,
  "records" : [ {
    "attributes" : {
      "type" : "ServiceAppointment",
      "url" : "/services/data/v53.0/sobjects/ServiceAppointment/08pB0000000aKf7IAE"
    },
    "Id" : "08pB0000000aKf7IAE",
    "SchedEndTime" : "2021-10-22T15:45:00.000+0000",
    "SchedStartTime" : "2021-10-22T15:00:00.000+0000",
    "ServiceTerritoryId" : "0HhB0000000TakhKAC",
    "WorkTypeId" : "08qB0000000Tf1FIAS"
  } ]
}

```

Parse the JSON response, and display the service appointments details on a page so that the user can change the multi-resource service appointment as needed.

On the next page, you can show the user an option to select a different service resource of an existing multi-resource appointment.


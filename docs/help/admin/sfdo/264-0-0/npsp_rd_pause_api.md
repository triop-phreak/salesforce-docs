---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e437d5bff330b0934db074657bca37e8255787f89f7f4e3110de2eccab15e7a
title: Recurring Donations Pause API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_rd_pause_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_rd_pause_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6108696d95a7a07c8d9933c8ffd54fee3f2585488d241f01c4ffc68620a1bf27
description: Write Apex code to pause a Recurring Donation programmatically using the Pause API.
products:
  - Nonprofit
release: "264"
---
# Recurring Donations Pause API

Write Apex code to pause a Recurring Donation programmatically using the Pause API.

With their recurring giving, your loyal donors provide your organization with a consistent source of funding. But life happens and a donor might request to temporarily suspend their giving due to travel, job loss, or unexpected expenses.

While CRM users can [Pause a Recurring Donation](https://help.salesforce.com/s/articleView?id=sfdo.npsp_pause_a_recurring_donation.htm&release=264.0.0&type=5 "Learn how to temporarily suspend donations, and restart them, when your donor wants to stop giving for a period of time.") through the user interface, NPSP also provides an API for pausing and unpausing Recurring Donations programmatically.

## Call Format

- **Global Class implementing the API**: Callable\_API
- **Global Method**: call()
- **Parameters**: Map<String, Object>

  
| Name | Data Type | Required |
| --- | --- | --- |
| PauseData | Map<Id, PauseDataObject> | Yes |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_note.png)

Note You can process up to 200 records in a single API call. If you have more records to process, use a batch or queueable job.

## PauseDataObject JSON Format

Construct the JSON request format with PauseDataObject mapped by Recurring Donation ID.

To pause a Recurring Donation, set the startDate and endDate, but set unPause to either false or null.

   
| Name | Data Type | Required | Description |
| --- | --- | --- | --- |
| startDate | Date | No | The pause start date |
| endDate | Date | No | The pause end date |
| statusReason | String | No | The pause reason. Values should match the Status Reason picklist. |
| unPause | Boolean | No | Use true to unpause a Recurring Donation. |

To unpause a Recurring Donation, only unPause needs to set to true. startDate and endDate should be null.

## JSON Response Format

The JSON response format shows pause information mapped by Recurring Donation ID.

   
| Name | Data Type | Required | Description |
| --- | --- | --- | --- |
| startDate | Date | No | The pause start date |
| endDate | Date | No | The pause end date |
| statusReason | String | No | The pause reason |
| unPause | Boolean | No | True means an unPause was requested. |
| isSuccess | Boolean | Yes | True means a successful request. |
| Error | String | Yes | A successful request returns 'OK'. A failed request returns an error message. |

## Code Sample and JSON Response

**Code Sample**

```java
// NOTE: Replace the "rd_id_n" in the set below with real recurring donation record ids
Map<Id,Object> rdPauseData = new Map<Id,Object>{
    'rd_id_1' => new PauseData(
        Date.Parse('04/01/2021'), Date.Parse('06/01/2021'), 'Vacation'
    ),
    'rd_id_2' => new PauseData(
        Date.Parse('07/01/2021'), Date.Parse('10/01/2021'), 'Job Change'
    ),
    'rd_id_3' => new PauseData(true),  /* Unpause an Rd */
    'rd_id_4' => new PauseData(
        Date.Parse('10/01/2021'), Date.Parse('05/01/2021'), 'Invalid Dates Test: end date before start date'
    ),
    'rd_id_5' => new PauseData(
        Date.Parse('01/01/2025'), Date.Parse('05/01/2025'), 'valid Dates Test'
    ),
    'rd_id_6' => new PauseData(
        Date.Parse('01/01/2019'), Date.Parse('03/01/2019'), 'Invalid Dates Test: start date in the past'
    ),
    'rd_id_7' => new PauseData(
        Date.Parse('10/01/2021'), Date.Parse('10/01/2025'), 'Invalid Dates Test: start and end date is more than 12 months'
    ),
    '003C00342992343' => new PauseData(
        Date.Parse('10/01/2021'), Date.Parse('05/01/2021'), 'Invalid RdId Test: Id not valid'
    )
};

Map<String, Object> params = new Map<String, Object> { 'PauseData' => rdPauseData };



try {
    // Convert Pause Data to Maps
    for (Id key : rdPauseData.keySet()) {
        String JSONPauseData = JSON.serialize(rdPauseData.get(key));
        rdPauseData.put(key, (Map<String, Object>)JSON.deserializeUntyped(JSONPauseData));
    }
    Map<String, Object> params = new Map<String, Object> { 'PauseData' => rdPauseData };
    
    // Convert Pause Data to Maps
     for (Id key : rdPauseData.keySet()) {
          String JSONPauseData = JSON.serialize(rdPauseData.get(key));
          rdPauseData.put(key, (Map<String, Object>)JSON.deserializeUntyped(JSONPauseData));
}

Map<String, Object> params = new Map<String, Object> { 'PauseData' => rdPauseData };

    npsp.Callable_API apiTest = new npsp.Callable_API();
    String jsonResponse = String.valueOf(apiTest.call('rd2.pause', params));
    Map<Id, PauseData> result =
        (Map<Id, PauseData>)JSON.deserialize(jsonResponse, Map<Id, PauseData>.class);
} catch(Exception ex) {
    System.debug('- Error Caught ' + ex.getMessage());
}


/**
* Object structure that is passed to the api call with the RD data to pause
* and is returned as the call response.
*/
private class PauseData {
    // Values passed TO the api:
    public Date startDate;
    public Date EndDate;
    public String statusReason;
    public Boolean unPause;
    // Values returned by the api:
    public Boolean isSuccess;
    public String error;
    
    // Constructor to define required values to pass to the api.
    public PauseData(Date startDate, Date endDate, String reason) {
        this.startDate = startDate;
        this.endDate = endDate;
        this.statusReason = reason;
        this.unPause = false;
    }
    
    // Constructor to unpause an Rd
    public PauseData(Boolean unPause) {
        this.unPause = unPause;
    }
}
```

**JSON Response**

```json
{
  "a092D000003Vp8pQAC":
  {
      "startDate" : 2021-06-14
      "endDate" : 2021-12-16
      "statusReason" : "vacation"
      "unPause" : false
      "isSuccess" : true
      "error" : "OK"
  },
  "a092D000003V4nHQAC":
  {
      "unPause" : true
      "isSuccess" : true
      "error" : "OK"
  },
  "a092D000003V4ngQAC":
  {
      "startDate" : 2021-06-14
      "endDate" : 2021-01-12
      "statusReason" : "vacation"
      "unPause" : false
      "isSuccess" : false
      "error" : "The pause End Date must be greater than the Start Date."
  },
  "a092D000003V4nIQAC":
  {
      "startDate" : 2021-06-14
      "endDate" : 2021-12-16
      "unPause" : true
      "isSuccess" : false
      "error" : "UnPause requests cannot include Start Date or End Date."
  },
  "a092D000003V4nJQAC":
  {
      "startDate" : 2021-06-14
      "endDate" : 2025-12-16
      "unPause" : true
      "isSuccess" : false
      "error" : "You can't pause Recurring Donations for more than a year. The pause End Date must be less than one year after the Start Date."
  },
}
```
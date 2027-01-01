---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66a3a8f23f9c32c8a3d5550f0dadb8f96a5eebc4d14b16a3a8fff18231a757da
title: Extend the Spot Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_extend_the_spot_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_extend_the_spot_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 426953d402a3b3d3b4ababc5e2014463f6e98f291f21e7e33bf0082a38f1d82a
description: Learn how to extend the spot calendar for Advertising Sales Management in Media Cloud.
products:
  - Media
release: "264"
---
# Extend the Spot Calendar

Learn how to extend the spot calendar for Advertising Sales Management in Media Cloud.

You can extend the spot calendar in the following ways:

## Create an Interface Implementation for the Spot Calendar

You can extend the spot calendar by creating your own Interface Implementation.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

1. In the App Launcher, search for and click **Interface Implementations**.
2. Search for and open **SfiAdsRadioService**.
3. Under Related, deactivate the current Interface Implementation Detail.
4. Click **New**.
5. Specify the appropriate custom class under Available Implementation, and select **Active** and **Default**.
6. Click **Save**.

The spot calendar in your org now defaults to the Interface Implementation you'd created. All transactions related to the Spot Calendar (including auto-populate, spot update, and spot delete) are routed through the custom class you've created, and all CRUD operations are handled in the custom class.

## Modify the Default Interface Implementation for the Spot Calendar

If you want to override certain transactions, or modify the fields before out-of-the-box transactions of your spot calendar, call the default implementations from your custom class.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Out-of-the-box, SfiAdsRadioService uses the DefaultRadioServiceImpl custom class. The details of the DefaultRadioServiceImpl custom class are as follows:

- Class name: DefaultRadioServiceImpl
- Method name: invokeMethod
- Payload:
    
    - String methodName. The name of the transaction.
    - Map<String,Object> input. The input to your custom interface is already in the expected format.
    - Map<String,Object> output. The output from the Salesforce Platform is returned here.
    - Map<String,Object> options. This is optional. You can send an empty map.

Possible values for methodName include the following:

- constructBroadcastCalendar. This method created the weekly broadcast calendar.
    
    Expected input:
    
    ```
    {
         "startDate": <Start Date>,
         "endDate": <End Date>,
         "formatter":'d/MM/yyyy'
    }
    ```
    
    Expected Output:
    
    ```
    {
         "hasSuccess": <boolean>,
         "allWeeks": <list of weeks from core>
    }
    ```
- updateIndividualSpot. This method updates an individual spot record.
    
    Expected input:
    
    ```
    {
         "AdQuoteLineUnitsSplit": {
              "Name": <name>,
              "StartDate": <startDate>,
              "EndDate": <endDate>,
              "AdQuoteLineId": <adQuoteLineId>,
              "Id": <id>
         }
    }
    ```
    
    Expected output:
    
    ```
    {
         "hasSuccess": <boolean>,
         "result": <response from core>
    }
    ```
- removeInvalidUnitsSplit. This method validates spot records against the Placement date range and removes the spots which are outside the specified date range.
    
    Expected input:
    
    ```
    {
         "AdQuoteLineIdList": <List of AdQuoteLineId>
    }
    ```
    
    Expected output:
    
    ```
    {
         "hasSuccess": <boolean>,
         "result": <response from core>
    }
    ```
- splitQuantityDistribution. This method contains the logic for the auto distribution of spots.
    
    Expected input:
    
    ```
    {
         "DistributionInputMap":[{
             "SpotList": [{
                "Name": <name>,
                "StartDate": <startDate>,
                "EndDate": <endDate>,
                "AdQuoteLineId": <adQuoteLineId>,
                "Id": <id>
             },{
                "Name": <name>,
                "StartDate": <startDate>,
                "EndDate": <endDate>,
                "AdQuoteLineId": <adQuoteLineId>,
                "Id": <id>
             }],
             "AdRequestedQuanity": <Total split count>
         }]
    }
    ```
    
    Expected output:
    
    ```
    {
         "hasSuccess": <boolean>,
         "result": <response from core>
    }
    ```
- upsertBuildAdQuoteLineUnitsSplits. This Method creates bulk spots after the auto distribution logic is complete.
    
    Expected input:
    
    ```
    {
         "AdQuoteLineUnitsSplits": [{
                "Name": <name>,
                "StartDate": <startDate>,
                "EndDate": <endDate>,
                "AdQuoteLineId": <adQuoteLineId>,
                "Id": <id>
             },{
                "Name": <name>,
                "StartDate": <startDate>,
                "EndDate": <endDate>,
                "AdQuoteLineId": <adQuoteLineId>,
                "Id": <id>
         }]
    ```
    
    Expected output:
    
    ```
    {
         "hasSuccess": <boolean>,
         "result": <response from core>
    }
    ```

The following is an example code for the custom implementation.

```
public class CustomSpotImpl implements VlocityOpenInterface, Callable
{
    public Object call(String action, Map<String, Object> args)
    {
        Map<String,Object> inputMap = (Map<String,Object>)args.get('input');
        Map<String,Object> outputMap = (Map<String,Object>)args.get('output');
        Map<String,Object> options = (Map<String,Object>)args.get('options');
        
        return invokeMethod(action, inputMap, outputMap, options);
    }

    public Boolean invokeMethod(String methodName, Map<String,Object> input, Map<String,Object> output, Map<String,Object> options) 
    {
        if (methodName == 'updateIndividualSpot') {
           //insert custom logic for this scenario
        } else {
           //calling OOTB for rest of the scenarios
           DefaultRadioServiceImpl impl = new DefaultRadioServiceImpl();
           impl.invokeMethod(methodName, input, output, options);
           return true;
        }
    }
}
```
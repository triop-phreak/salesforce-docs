---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d61b804bf5c7ad12e57f6d7bc18377b0ecf1afb03cf4a8ef032d006591bdbb9
title: Create the MediaAdSalesCustomRadioHandler Apex Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_create_mediaadsalescustomradiohandler.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_create_mediaadsalescustomradiohandler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97130d3eef1fa168898bd2fb8d36c2efb1394d8b0959c462a5c8b055b1f34152
description: The MediaAdSalesCustomRadioHandler Apex class fetches the units for a particular quote line item, and assigns custom properties, such as info, stausCode, and customClass, to the line item, according to the convertSplitsToRecords method in the Apex class.
products:
  - Media
release: "264"
---
# Create the MediaAdSalesCustomRadioHandler Apex Class

The MediaAdSalesCustomRadioHandler Apex class fetches the units for a particular quote line item, and assigns custom properties, such as info, stausCode, and customClass, to the line item, according to the convertSplitsToRecords method in the Apex class.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53463e53">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53463e53 ">To edit profiles:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53463e53 ">Manage Profiles and Permission Sets</td>
          </tr>
        </tbody>
      </table>

1. From the Developer Console, create the MediaAdSalesCustomRadioHandler Apex class.
    
    Here's sample Apex class content. In this example, we use the custom classes spot-calendar-red and spot-calendar-blue.
    
    ```
    public class MediaAdSalesCustomRadioHandlerDoc { global class MediaAdSalesCustomRadioHandler implements vlocity_cmt.VlocityOpenInterface, Callable {
    
        private String KEY_AD_QUOTE_ID = 'AdQuoteId';
    
        public Boolean call(String action, Map<String, Object> args)
        {
            Map<String, Object> input = (Map<String, Object>) args.get('input');
            Map<String, Object> output = (Map<String, Object>) args.get('output');
            Map<String, Object> options = (Map<String, Object>) args.get('options');
            return invokeMethod(action, input, output, options);
        }
        
        public Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options) {
            switch on methodName
            {
                when 'checkAvailability' 
                {
                    output.putAll(checkAvailability(input));
                    return true;
                }
            }
            return false;
        }
        
        
        private List<Object> convertSplitsToRecords(List<SObject> splits) {
            List<Object> records = new List<Object>();
            List<String> fields = new List<String>{ 'Id', 'Name', 'SplitQuantity', 'StartDate', 'EndDate', 'AdQuoteLineId' };
            for (SObject split: splits) {
                Map<String, Object> record = new Map<String, Object>();
                for (String field: fields) {
                    record.put(field, split.get(field));
                }
                
                Integer randomNum = Integer.valueOf(Math.random() * 10);
                if(randomNum !=8){
                    record.put('info', 'Some Info Message for ' + ((String) record.get('AdQuoteLineId')));
                if (randomNum < 2) {
                    record.put('statusCode', 'Available');
                } else if (randomNum < 3) {
                    record.put('statusCode', 'Not Available');
                } else if (randomNum < 5) {
                    record.put('statusCode', 'Partially Available');
                } else if (randomNum < 7) {
                    record.put('customClass', 'spot-calendar-red');
                } else {
                    record.put('customClass', 'spot-calendar-blue');
                }
                }
                
                records.add(record);
            }
            
            return records;
        }
        
        
        public Map<String, Object> checkAvailability(Map<String, Object> input) {
            
            String adQuoteId = (String) input.get(KEY_AD_QUOTE_ID);
            List<SObject> splits = [
                SELECT Id, Name, SplitQuantity, StartDate, EndDate, AdQuoteLineId
                FROM AdQuoteLineUnitsSplit
                WHERE AdQuoteLine.AdQuoteId = :adQuoteId
            ];
            
            Map<String, Object> result = new Map<String, Object>();
            result.put('response', convertSplitsToRecords(splits));
            return result;
        }
    }
                                                   }
    ```
2. Save your changes.
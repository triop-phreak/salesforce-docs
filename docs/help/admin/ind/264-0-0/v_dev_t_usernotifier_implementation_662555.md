---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ee3379047acc1c2ade9f665caa487b68ccd1feef5fb5d6629d307808fedf64b
title: UserNotifier Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_usernotifier_implementation_662555.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_usernotifier_implementation_662555.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cee19c5973dffe8ad6819523e3598c0951edc9087c5577166f75d6e9489b027f
description: Abstracts the notification framework used when sending notifications. You can invoke this implementation to send job completion or alert notification to the users.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# UserNotifier Implementation

Abstracts the notification framework used when sending notifications. You can invoke this implementation to send job completion or alert notification to the users.

**Interface**

VlocityOpenInterface

**Type**

Loosely typed

**Triggered When**

Invoked after the completion of asynchronous batch actions in the multi-site and bulk-ordering flows. These batch actions include ApplyToGroup, PriceAndValidate, and CreateAndSubmitOrders. You can use this implementation to trigger any kind of notifications.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196990e68">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196990e74">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e68 ">
            <p style="margin-bottom:0;">public</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e74 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">vlocity_cmt.VOIInvoker.invokeMethod('UserNotifier', input, output, options);</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultUserNotifierImplementation sends out of the box Salesforce app notifications.

**Other Implementations**

None.

**Input Parameters**

A map containing the following key and value pairs:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Input Map Parameters">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196990e147">
            <p style="margin-bottom:0;">Input Field</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196990e153">
            <p style="margin-bottom:0;">Data Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196990e159">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e147 ">
            <p style="margin-bottom:0;">title</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e153 ">
            <p style="margin-bottom:0;">String</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e159 ">
            <p style="margin-bottom:0;">Title of the notification.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e147 ">
            <p style="margin-bottom:0;">body</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e153 ">
            <p style="margin-bottom:0;">String</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e159 ">
            <p style="margin-bottom:0;">Body of the notification.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e147 ">
            <p style="margin-bottom:0;">userID</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e153 ">
            <p style="margin-bottom:0;">List &lt;String&gt; or String</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e159 ">
            <p style="margin-bottom:0;">Recipients of the notification. Use List if there’s more than one
              recipient.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e147 ">
            <p style="margin-bottom:0;">customNotificationTypeName</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e153 ">
            <p style="margin-bottom:0;">String</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e159 ">
            <p>Custom metadata for sending notifications. </p>
            <p style="margin-bottom:0;">Follow the
              instructions in <a href="https://help.salesforce.com/s/articleView?id=notif_builder_custom_type.htm&amp;amp;type=5&amp;amp;language=en_US" target="_blank">Create a Notification Type</a> to create your notification
              type.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e147 ">
            <p style="margin-bottom:0;">targetID</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e153 ">
            <p style="margin-bottom:0;">String</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e159 ">
            <p>Salesforce record ID. </p>
            <p style="margin-bottom:0;">Specifies the record ID for which
              the notification is generated.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e147 ">
            <p style="margin-bottom:0;">targetPageRef</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e153 ">
            <p style="margin-bottom:0;">String</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196990e159 ">
            <p style="margin-bottom:0;">Target page reference URL. </p>
          </td>

        </tr>
      </tbody>
    </table>

**Sample Input**

```
{  "appNotification":
  { 
   "title": "Job completed",    
   "body": "Job completed successfully",
   "userID": [      "0054x0000011IbJAAU"    ],    
   "customNotificationTypeName": "CMEbatchJob",
   "targetID": "8014x000000M7hYAAS"  
  }
}
```

**Output Parameters**

A map object containing the keys suffixed with a status message for each notification.

**Sample Output**

```
{  
    "appNotification": "OK",  
    "emailNotificationError": "Required field To  missing. Provide the parameter."
}
```

**Sample Implementation**

```
global class SampleUserNotifierImplementation implements vlocity_cmt.VlocityOpenInterface
{
public Boolean invokeMethod(
       String methodName, 
       Map<String, Object> inputMap, 
       Map<String, Object> outputMap, 
       Map<String, Object> options)
   {
       /*
        * check for cpq boolean flag before sending notification
        */
       if(CustomSettingsUtilities.getCpqConfigurationSetupBooleanValue('EnableUserNotifier',true))
       {
            if(methodName != null)
            {
                // check the method being invoked
                if(methodName.equalsIgnoreCase('sendNotifications'))
                {
                    return sendNotifications(inputMap, outputMap, options);
                }
            }
       }
       else
       {
        outputMap.put('error','Notifications aren’t enabled');
       }
       return false;
   }
   private static Boolean sendNotifications(
       Map<String, Object> input, 
       Map<String, Object> output, 
       Map<String, Object> options)
   {
       //channels to send notifications
       // add your own channels to the input 
       // and add a method for them.
       Set<String> channelsToSendNotifs = new Set<String>();
       channelsToSendNotifs = input.keySet();
       List<String> notifiersToCall = new List<String>();
       Boolean allNotifsSuccess = true;
       for (String channel : channelsToSendNotifs) 
       {
           if(channel.equals('appNotification'))
           {
                notifiersToCall.add('appNotification');
           }
           // add more methods here 
           else
           {
                allNotifsSuccess = false;
                output.put(channel,'Channel not found');
           }
        }
    for(String notifier : notifiersToCall)
       {
            Boolean ableToSend = false;
            try
            {
                if(notifier == 'appNotification')
                {
                    ableToSend = sendAppNotification((Map<String, Object>) input.get('appNotification'));
                }
                // add more notifier channels here 
            }
            catch(Exception e)
            {
                String outKey = notifier + 'Error';
                String outVal = String.valueOf(e);
                output.put(outKey,outVal);
            }
            finally
            {
                if(!ableToSend)
                {
                    allNotifsSuccess = false;
                }
                else
                {
                    String outKey = notifier;
                    output.put(outKey,'OK');
                }
            }       
        }
       
       return allNotifsSuccess;
    }
    private static Boolean sendAppNotification(Map<String,Object> inputCustomNotification)
    {
       // create your implementation of app notification
    }
    // add any more channel methods
       
}
```
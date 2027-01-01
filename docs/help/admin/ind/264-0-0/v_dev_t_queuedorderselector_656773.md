---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e7492b519ba122557c0128cd6db780afd0c00c5ae60fdf7dfac52feefcf1e461
title: QueuedOrderSelector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_queuedorderselector_656773.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_queuedorderselector_656773.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74ba78d32ffb0886d4d587cb88a26d332a612bdd31a1015c8b9e141dc9184491
description: This interface is used in the Submit Order batch job. The implementation returns a list of orders. The returned order list is processed by batch jobs.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# QueuedOrderSelector

This interface is used in the Submit Order batch job. The implementation returns a list of orders. The returned order list is processed by batch jobs.

The default implementation is DefaultQueuedOrderSelectorImplementation.

The custom implementation class must implement VlocityOpenInterface. The write logic for method name is getQueuedOrders.

**Sample Implementation**

```
public with sharing class MyQueuedOrderImpl implements VlocityOpenInterface{

        private static final String NSP = 'vlocity_cmt__;

    /*
     * invoke method.
     */
    public Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, 
                              Object> output, Map<String, Object> options)
    {
        if (methodName.equals('getQueuedOrders'))
        {
            getQueuedOrders(input, output, options);
            return true;
        }
        return false;
    }

    private void getQueuedOrders(Map<String, Object> input, Map<String, Object> output,
                                 Map<String, Object> options)
    {
        String query = 'Select Id From Order Where '+ NSP + 'OrderStatus__c = \'Queued\' '+
                    'AND Status != \'Activated\' ' +
                    'AND '+ NSP +'RequestedStartDate__c != null order by '+ NSP + 'RequestedStartDate__c';
        Logger.debug(query);
        output.put('orderList', Database.query(query));
    }
}
```
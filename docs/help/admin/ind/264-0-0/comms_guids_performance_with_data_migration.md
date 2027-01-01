---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b1bf987ab4c4f1620beb40148fad0441a9dd24217766ccb2157ec3dac903809
title: GUIDs Performance with Data Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_guids_performance_with_data_migration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_guids_performance_with_data_migration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7c9126e4e584f6a090185626d6df81b2bc3320d030255265f73f9bd39799fee
description: You can use the GUIDs Performance feature for converting affected records in the interest of obtaining maximum performance benefit. This allows you to maximize the performance of certain operations when they interact with the affected records.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# GUIDs Performance with Data Migration

You can use the GUIDs Performance feature for converting affected records in the interest of obtaining maximum performance benefit. This allows you to maximize the performance of certain operations when they interact with the affected records.

This process is optional. There is no need to convert records using this process to obtain proper functionality with the GUID feature on or off.

The GUIDs performance feature is built to be compatible with earlier releases. Errors do not occur if legacy records are not converted. However, if legacy records are not converted, then an extra write DML operation may occur during transactions that creates additional records in the same container. A container can be an:

- Account containing assets
- Order containing OrderItems
- Quote containing QuoteLineItems
- Opportunity containing OpportunityLineItems

For example, if legacy assets are not converted and the GUID feature is enabled, performance benefits are still the same for any resulting Asset-to-Order operation because, for example, the order is entirely new even though it was modeled after the existing unconverted Assets. The new order line items in the new order can use GUIDs without violating the mixing rule and obtain improved performance as a result.

However, if one or more order items are added to the order and the order is submitted, the resulting submit operation incurs an extra, potentially costly, DML write operation. The reason is that the relevant target container in this operation is the existing Account that already has unconverted assets. To avoid violating the mixing principle, the code must then write the new assets using Salesforce IDs, which requires a separate write operation.

## Options for GUIDConverterBatchProcessor

The options for the GUIDConverterBatchProcessor are supplied through the constructor, as in the example above. These options are:

- Parameter #1: Container Name
    
    This parameter can be one of the following:
    
    - Account -- for Asset scanning or conversion.
    - Order -- for OrderItem scanning or conversion.
    - Quote -- for QuoteLineItem scanning / conversion.
    - Opportunity -- for OpportunityLineItem scanning / conversion.
    
    If Account is specified then Assets are scanned or converted, depending on the option you chose in the second parameter, for each Account in the system. Similarly, if Order is specified, then OrderItem records are scanned, etc.
- Parameter #2: Option
    
    This parameter can be any of the values specified in the GUIDConverterBatchProcessor.Options enum:
    
    - COUNT\_ONLY
        
        - Scans the record types indicated by the first parameter.
        - Returns a count of the number of containers that need conversion in the response email.
        - Does not modify data.
    - SUPPLY\_IDS\_ONLY
        
        - Scans the record types indicated by the first parameter.
        - Returns a count of the number of containers that need conversion and specifies the Salesforce ID values of those containers in the response email.
        - Does not modify data.
    - CONVERT
        
        - Scans and converts the record types indicated by the first parameter.
        - Returns a count of the containers converted and a list of the Salesforce IDs of any container that could not be converted due to an error condition.
        - If any containers require conversion, related hierarchy fields `vlocity_cmt__ParentItemId__c` and `vlocity_cmt__RootItemId__c` are modified in the related line item records.
- Parameter #3: Container Skip List
    
    This parameter is optional. It can be null. If specified, this parameter must be a list of containers IDs that should not be scanned or converted during the run. The intended use is null unless a problematic container, such as Account, was identified during a previous batch job. Such containers are identified by ID in the response email and can be supplied to the constructor so they do not affect the processing of other containers.

## Governor Limits and Need for Limiting Batch Size

Apex batch job execution is subject to governor limits that are similar to those for other transaction types for each batch execution. For the GUIDConverterBatchProcessor, a batch is a number of containers specified by ID. That batch size is controlled by an optional second parameter to the Database.executeBatch() call but defaults to 200.

If you encounter governor limit exceptions while executing the batch process, try reducing the batch size by passing, for example, 100 as the second parameter to Database.executeBatch()).

- **[Running the Conversion Batch Process](https://help.salesforce.com/s/articleView?id=ind.comms_running_the_conversion_batch_process.htm&release=264.0.0&type=5)**  
    Salesforce Salesforce provides unmanaged Apex code to facilitate the one-time conversion of legacy records. The conversion process leverages Salesforce’s batch processing.
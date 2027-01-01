---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 15da6f324abf82329a236bb974cb5b1df081bd976a1a1b72d6a8aef0c73a1542
title: PickTicket Class
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_ConnectAPI_PickTicket_static_methods.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_PickTicket_static_methods.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 285161bfa31c158a773679328aa70b8cacb1b720a32b1b2ad6aa6b776509be56
description: Create tickets to fulfill orders.These methods are for PickTicket. All methods are static.Distribute picked quantities among orders in a pick ticket.
---
# PickTicket Class

Create tickets to fulfill orders.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_classes_connect_api.htm "The ConnectApi namespace (also called Connect in Apex) provides classes for accessing the same data available in Connect REST API. Use Connect in Apex to create custom experiences in Salesforce.")

## PickTicket Methods

These methods are for PickTicket. All methods are static.

- **[distributePickedQuantities(distributePickedQuantitiesInput)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_PickTicket_static_methods.htm#apex_ConnectAPI_PickTicket_distributePickedQuantities_1)**  
    Distribute picked quantities among orders in a pick ticket.

### distributePickedQuantities(distributePickedQuantitiesInput)

Distribute picked quantities among orders in a pick ticket.

#### API Version

58.0

#### Requires Chatter

No

#### Signature

public static ConnectApi.DistributePickedQuantitiesOutputRepresentation distributePickedQuantities(ConnectApi.DistributePickedQuantitiesInputRepresentation distributePickedQuantitiesInput)

#### Parameters

distributePickedQuantitiesInput

Type: [ConnectApi.DistributePickedQuantitiesInputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_distribute_picked_quantities.htm "Input representation to Distribute Picked Quantities")

Input to distribute picked quantities.

#### Return Value

Type: [ConnectApi.DistributePickedQuantitiesOutputRepresentation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_distribute_picked_quantities_output.htm "Output representation of where the quantities were distributed in orders and any remaining quantity")
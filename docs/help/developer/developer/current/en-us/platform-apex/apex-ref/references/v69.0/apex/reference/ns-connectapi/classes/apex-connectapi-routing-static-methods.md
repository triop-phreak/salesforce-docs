---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9260ff60770aa791781bdbc773832e21ef6bdcd00c40dc575139f4998d4a130
title: Routing Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-routing-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-routing-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ef7b9d624054f876759c661c38c0d0b837b990a3673834d7a574c61531630ca
products:
  - Salesforce Platform
---

# Routing Class

Route orders to inventory locations in Order Management.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Routing Methods

These methods are for `Routing`. All methods are static.

-   **[confirmHeldFOCapacity(confirmHeldFOCapacityInput)](#confirmheldfocapacityconfirmheldfocapacityinput)**  


    Confirm held fulfillment order capacity at one or more locations. This call decreases a location’s held capacity and increases its assigned fulfillment order count. Confirm held capacity when you assign a fulfillment order to a location.

-   **[findRoutesWithFewestSplits(findRoutesWithFewestSplitsInputRepresentation)](#findrouteswithfewestsplitsfindrouteswithfewestsplitsinputrepresentation)**  


    Returns combinations of inventory locations that can fulfill an order within a specified limit of shipment splits. By default, checks up to 1,000,000 potential routes, returning a maximum of 10,000 results.

-   **[findRoutesWithFewestSplitsUsingOCI(findRoutesWithFewestSplitsUsingOCIInput)](#findrouteswithfewestsplitsusingocifindrouteswithfewestsplitsusingociinput)**  


    For one or more order summaries, find inventory availability using Omnichannel Inventory and identify the fulfillment routes with fewest splits. By default, checks up to 1,000,000 potential routes, returning a maximum of 10,000 results. This method combines the functionality of the `getInventoryAvailability()` and `findRoutesWithFewestSplits()` methods.

-   **[getFOCapacityValues(getFOCapacityValuesInput)](#getfocapacityvaluesgetfocapacityvaluesinput)**  


    Get information about the current fulfillment order capacity of one or more locations.

-   **[holdFOCapacity(holdFOCapacityInput)](#holdfocapacityholdfocapacityinput)**  


    Hold fulfillment order capacity at a location. Holding capacity at a location reserves a space for a fulfillment order that you’ll assign to it.

-   **[rankAverageDistance(rankAverageDistanceInputRepresentation)](#rankaveragedistancerankaveragedistanceinputrepresentation)**  


    Calculates the average distance from sets of inventory locations to an order recipient, and ranks them. Use this method to compare the average shipping distances for different sets of locations that can fulfill an order. While this method is executing, you can’t invoke another Apex callout.

-   **[releaseHeldFOCapacity(releaseHeldFOCapacityInput)](#releaseheldfocapacityreleaseheldfocapacityinput)**  


    Release held fulfillment order capacity at one or more locations. This call decreases a location’s held capacity without changing its assigned fulfillment order count. Release held capacity when you cancel the assignment of a fulfillment order to a location.


### `confirmHeldFOCapacity(confirmHeldFOCapacityInput)`

Confirm held fulfillment order capacity at one or more locations. This call decreases a location’s held capacity and increases its assigned fulfillment order count. Confirm held capacity when you assign a fulfillment order to a location.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ConfirmHeldFOCapacityOutputRepresentation confirmHeldFOCapacity(ConnectApi.ConfirmHeldFOCapacityInputRepresentation confirmHeldFOCapacityInput)`



#### Parameters

- _confirmHeldFOCapacityInput_

    - : Type: [`ConnectApi.ConfirmHeldFOCapacityInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-confirm-held-f-o-capacity.md)

      The input includes, for each fulfillment order, the location where capacity is held for it.

#### Return Value

Type: [`ConnectApi.ConfirmHeldFOCapacityOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-confirm-held-f-o-capacity-output.md)

### `findRoutesWithFewestSplits(findRoutesWithFewestSplitsInputRepresentation)`

Returns combinations of inventory locations that can fulfill an order within a specified limit of shipment splits. By default, checks up to 1,000,000 potential routes, returning a maximum of 10,000 results.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FindRoutesWithFewestSplitsOutputRepresentation findRoutesWithFewestSplits(ConnectApi.FindRoutesWithFewestSplitsInputRepresentation findRoutesWithFewestSplitsInputRepresentation)`



#### Parameters

- _findRoutesWithFewestSplitsInputRepresentation_

    - : Type: [`ConnectApi.FindRoutesWithFewestSplitsInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-find-routes-with-fewest-splits.md)

      The input includes the ordered item quantities, data about available inventory, and, optionally, a maximum allowable number of shipment splits.

#### Return Value

Type: [`ConnectApi.FindRoutesWithFewestSplitsOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-find-routes-with-fewest-splits-output.md)

### `findRoutesWithFewestSplitsUsingOCI(findRoutesWithFewestSplitsUsingOCIInput)`

For one or more order summaries, find inventory availability using Omnichannel Inventory and identify the fulfillment routes with fewest splits. By default, checks up to 1,000,000 potential routes, returning a maximum of 10,000 results. This method combines the functionality of the `getInventoryAvailability()` and `findRoutesWithFewestSplits()` methods.

#### API Version

54.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.FindRoutesWithFewestSplitsUsingOCIOutputRepresentation findRoutesWithFewestSplitsUsingOCI(ConnectApi.FindRoutesWithFewestSplitsUsingOCIInputRepresentation findRoutesWithFewestSplitsUsingOCIInput)`



#### Parameters

- _findRoutesWithFewestSplitsUsingOCIInput_

    - : Type: [`ConnectApi.FindRoutesWithFewestSplitsUsingOCIInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-find-routes-with-fewest-splits-using-o-c-i.md)

      The input includes, for each order, the ordered item quantities, the assigned location group or locations, and, optionally, a maximum allowable number of shipment splits and a list of locations to exclude from the calculation.

#### Return Value

Type: [`ConnectApi.FindRoutesWithFewestSplitsUsingOCIOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-find-routes-with-fewest-splits-using-o-c-i-output.md)

**See Also**  


-   [getInventoryAvailability(inventoryAvailabilityInputRepresentation)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-omnichannelinventoryservice-static-methods.md#getinventoryavailabilityinventoryavailabilityinputrepresentation)
-   [findRoutesWithFewestSplits(findRoutesWithFewestSplitsInputRepresentation)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-routing-static-methods.md#findrouteswithfewestsplitsfindrouteswithfewestsplitsinputrepresentation)

### `getFOCapacityValues(getFOCapacityValuesInput)`

Get information about the current fulfillment order capacity of one or more locations.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.GetFOCapacityValuesOutputRepresentation getFOCapacityValues(ConnectApi.GetFOCapacityValuesRequestInputRepresentation getFOCapacityValuesInput)`



#### Parameters

- _getFOCapacityValuesInput_

    - : Type: [`ConnectApi.GetFOCapacityValuesRequestInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-get-f-o-capacity-values-request.md)

      Locations to get fulfillment order capacity information about.

#### Return Value

Type: [`ConnectApi.GetFOCapacityValuesOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-get-f-o-capacity-values-output.md)

### `holdFOCapacity(holdFOCapacityInput)`

Hold fulfillment order capacity at a location. Holding capacity at a location reserves a space for a fulfillment order that you’ll assign to it.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.HoldFOCapacityOutputRepresentation holdFOCapacity(ConnectApi.HoldFOCapacityInputRepresentation holdFOCapacityInput)`



#### Parameters

- _holdFOCapacityInput_

    - : Type: [`ConnectApi.HoldFOCapacityInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-hold-f-o-capacity.md)

      The input includes, for each fulfillment order, the location to hold capacity for it.

#### Return Value

Type: [`ConnectApi.HoldFOCapacityOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-hold-f-o-capacity-output.md)

### `rankAverageDistance(rankAverageDistanceInputRepresentation)`

Calculates the average distance from sets of inventory locations to an order recipient, and ranks them. Use this method to compare the average shipping distances for different sets of locations that can fulfill an order. While this method is executing, you can’t invoke another Apex callout.

#### API Version

51.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.RankAverageDistanceOutputRepresentation rankAverageDistance(ConnectApi.RankAverageDistanceInputRepresentation rankAverageDistanceInputRepresentation)`



#### Parameters

- _rankAverageDistanceInputRepresentation_

    - : Type: [`ConnectApi.RankAverageDistanceInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-rank-average-distance.md)

      An order recipient’s geographic location and information about sets of inventory locations that can fulfill the order.

#### Return Value

Type: [`ConnectApi.RankAverageDistanceOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-rank-average-distance-output.md)

### `releaseHeldFOCapacity(releaseHeldFOCapacityInput)`

Release held fulfillment order capacity at one or more locations. This call decreases a location’s held capacity without changing its assigned fulfillment order count. Release held capacity when you cancel the assignment of a fulfillment order to a location.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.ReleaseHeldFOCapacityOutputRepresentation releaseHeldFOCapacity(ConnectApi.ReleaseHeldFOCapacityInputRepresentation releaseHeldFOCapacityInput)`



#### Parameters

- _releaseHeldFOCapacityInput_

    - : Type: [`ConnectApi.ReleaseHeldFOCapacityInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-release-held-f-o-capacity.md)

      The input includes, for each fulfillment order, the location that holds the capacity to release.

#### Return Value

Type: [`ConnectApi.ReleaseHeldFOCapacityOutputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-release-held-f-o-capacity-output.md)


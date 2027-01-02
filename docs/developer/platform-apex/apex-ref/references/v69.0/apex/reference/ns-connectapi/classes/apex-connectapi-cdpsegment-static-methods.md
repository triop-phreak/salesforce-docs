---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce0b21d479f49ce0c5306d185858537063072ad6c1c6e2b77bba8615b34f3d78
title: CdpSegment Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-cdpsegment-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-cdpsegment-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca342cbc1791ae4c055f2355ae44569f80cba701a99a126648b456fadfffdeff
products:
  - Salesforce Platform
---

# CdpSegment Class

Create, delete, get, publish, and update Data 360 segments.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## CdpSegment Methods

These methods are for `CdpSegment`. All methods are static.

-   **[createSegment(input)](#createsegmentinput)**  


    Create a segment.

-   **[createSegment(input, dataspace)](#createsegmentinput-dataspace)**  


    Create a segment in a dataspace.

-   **[deactivateSegmentByApiName(segmentApiName)](#deactivatesegmentbyapinamesegmentapiname)**  


    Deactivate a segment by API name.

-   **[deactivateSegmentById(segmentId)](#deactivatesegmentbyidsegmentid)**  


    Deactivate a segment by ID.

-   **[deleteSegment(segmentApiName)](#deletesegmentsegmentapiname)**  


    Delete a segment.

-   **[executePublishAdhoc(segmentId)](#executepublishadhocsegmentid)**  


    Publish a segment.

-   **[getSegment(segmentApiName)](#getsegmentsegmentapiname)**  


    Get a segment by API name.

-   **[getSegmentById(segmentId)](#getsegmentbyidsegmentid)**  


    Get a segment by ID.

-   **[getSegments()](#getsegments)**  


    Get segments.

-   **[getSegmentsPaginated(batchSize, offset, orderBy)](#getsegmentspaginatedbatchsize-offset-orderby)**  


    Get an ordered batch of paginated segments.

-   **[getSegmentsPaginated(batchSize, offset, orderBy, dataspace)](#getsegmentspaginatedbatchsize-offset-orderby-dataspace)**  


    Get an ordered batch of paginated segments in a dataspace.

-   **[getSegmentsFilteredPaginated(batchSize, offset, orderBy, filters)](#getsegmentsfilteredpaginatedbatchsize-offset-orderby-filters)**  


    Get an ordered and filtered batch of paginated segments.

-   **[getSegmentsFilteredPaginated(batchSize, offset, orderBy, dataspace, filters)](#getsegmentsfilteredpaginatedbatchsize-offset-orderby-dataspace-filters)**  


    Get an ordered and filtered batch of paginated segments in a dataspace.

-   **[updateSegment(segmentApiName, input)](#updatesegmentsegmentapiname-input)**  


    Update a segment.


### `createSegment(input)`

Create a segment.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentOutput createSegment(ConnectApi.CdpSegmentInput input)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.CdpSegmentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-segment.md)

      A `ConnectApi.CdpSegmentInput` class.

#### Return Value

Type: [`ConnectApi.CdpSegmentOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-output.md)

### `createSegment(input, dataspace)`

Create a segment in a dataspace.

#### API Version

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentOutput createSegment(ConnectApi.CdpSegmentInput input, String dataspace)`



#### Parameters

- _input_

    - : Type: [`ConnectApi.CdpSegmentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-segment.md)

      A `ConnectApi.CdpSegmentInput` class.

- _dataspace_

    - : Type: String

      Name of the dataspace in which to perform the action. The user must have permission to the specified dataspace. Specify `default` to use the default dataspace.

#### Return Value

Type: [`ConnectApi.CdpSegmentOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-output.md)

### `deactivateSegmentByApiName(segmentApiName)`

Deactivate a segment by API name.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentActionOutput deactivateSegmentByApiName(String segmentApiName)`



#### Parameters

- _segmentApiName_

    - : Type: String

      API name of the segment.

#### Return Value

Type: [`ConnectApi.CdpSegmentActionOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-action-output.md)

### `deactivateSegmentById(segmentId)`

Deactivate a segment by ID.

#### API Version

59.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentActionOutput deactivateSegmentById(String segmentId)`



#### Parameters

- _segmentId_

    - : Type: String

      ID of the segment.

#### Return Value

Type: [`ConnectApi.CdpSegmentActionOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-action-output.md)

### `deleteSegment(segmentApiName)`

Delete a segment.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static Void deleteSegment(String segmentApiName)`



#### Parameters

- _segmentApiName_

    - : Type: String

      API name of the segment.

#### Return Value

Type: Void

### `executePublishAdhoc(segmentId)`

Publish a segment.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentActionOutput executePublishAdhoc(String segmentId)`



#### Parameters

- _segmentId_

    - : Type: String

      ID of the segment to publish.

#### Return Value

Type: [`ConnectApi.CdpSegmentActionOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-action-output.md)

### `getSegment(segmentApiName)`

Get a segment by API name.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentContainerOutput getSegment(String segmentApiName)`



#### Parameters

- _segmentApiName_

    - : Type: String

      API name of the segment.

#### Return Value

Type: [`ConnectApi.CdpSegmentContainerOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-container-output.md)

### `getSegmentById(segmentId)`

Get a segment by ID.

#### API Version

65.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentContainerOutput getSegmentById(String segmentId)`



#### Parameters

- _segmentId_

    - : Type: String

      ID of the segment.

#### Return Value

Type: [`ConnectApi.CdpSegmentContainerOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-container-output.md)

### `getSegments()`

Get segments.

#### API Version

55.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentContainerOutput getSegments()`



#### Return Value

Type: [`ConnectApi.CdpSegmentContainerOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-container-output.md)

### `getSegmentsPaginated(batchSize, offset, orderBy)`

Get an ordered batch of paginated segments.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentContainerOutput getSegmentsPaginated(Integer batchSize, Integer offset, String orderBy)`



#### Parameters

- _batchSize_

    - : Type: Integer

      Number of segments to return at one time. Values are from `1` through `200`. For example, specify `20` to return 20 segments.

- _offset_

    - : Type: Integer

      Number of segments to skip before returning results. Specify `0` to skip no segments.

- _orderBy_

    - : Type: String

      Sort order for the result set. Specify a field value followed by an optional sort order, `ASC` or `DESC`. For example, `Name ASC` sorts results by `Name` in ascending order, and `MarketSegmentType DESC` sorts results by `MarketSegmentType` in descending order. Omit `ASC` and `DESC` to return results in ascending order by default.

#### Return Value

Type: [`ConnectApi.CdpSegmentContainerOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-container-output.md)

### `getSegmentsPaginated(batchSize, offset, orderBy, dataspace)`

Get an ordered batch of paginated segments in a dataspace.

#### API Version

58.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentContainerOutput getSegmentsPaginated(Integer batchSize, Integer offset, String orderBy, String dataspace)`



#### Parameters

- _batchSize_

    - : Type: Integer

      Number of segments to return at one time. Values are from `1` through `200`. For example, specify `20` to return 20 segments.

- _offset_

    - : Type: Integer

      Number of segments to skip before returning results. Specify `0` to skip no segments.

- _orderBy_

    - : Type: String

      Sort order for the result set. Specify a field value followed by an optional sort order, `ASC` or `DESC`. For example, `Name ASC` sorts results by `Name` in ascending order, and `MarketSegmentType DESC` sorts results by `MarketSegmentType` in descending order. Omit `ASC` and `DESC` to return results in ascending order by default.

- _dataspace_

    - : Type: String

      Name of the dataspace in which to perform the action. The user must have permission to the specified dataspace. Specify `default` to use the default dataspace.

#### Return Value

Type: [`ConnectApi.CdpSegmentContainerOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-container-output.md)

### `getSegmentsFilteredPaginated(batchSize, offset, orderBy, filters)`

Get an ordered and filtered batch of paginated segments.

#### API Version

65.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentContainerOutput getSegmentsFilteredPaginated(Integer batchSize, Integer offset, String orderBy, String filters)`



#### Parameters

**_batchSize_**

Type: Integer

Number of segments to return at one time. Values are from `1` through `200`. For example, specify `20` to return 20 segments.

**_offset_**

Type: Integer

Number of segments to skip before returning results. Specify `0` to skip no segments.

**_orderBy_**

Type: String

Sort order for the result set. Specify a field value followed by an optional sort order, `ASC` or `DESC`. For example, `Name ASC` sorts results by `Name` in ascending order, and `MarketSegmentType DESC` sorts results by `MarketSegmentType` in descending order. Omit `ASC` and `DESC` to return results in ascending order by default.

**_filters_**

Type: String

Filter the result set to a more narrow scope based on segment attributes. Specify a maximum of 10 filters. Separate each filter by an `AND` logical operator.

These values are supported:

-   `LastPublishedEndDateTime` - Not present in the output type. Indicates the end date and time when the segment was last published. Use only the `!=` operator with this value.
-   `MarketSegmentType` - Matches field `segmentType`.
-   `Name` - Matches field `disaplyName`.
-   `SegmentOn` - Matches field `segmentOnApiName`.
-   `SegmentStatus` - Matches field `segmentStatus`.

These operators are supported:

-   `contains` - Search operator for identifying strings or substrings within a field.
-   `eq` - Equality operator for identifying values that match exactly.
-   `in` - Comparison operator for determining whether a field matches one or more specified values.
-   `!=` - Inequality operator for determining values that don't match.

These are examples of filter parameter specifications:

-   `Name != NULL AND Name In Seg 01,seg 02 AND Name contains seg AND Name eq seg 01`
-   `SegmentStatus != NULL AND SegmentStatus In Processing,Active AND SegmentStatus contains ive AND SegmentStatus eq active`
-   `MarketSegmentType != NULL AND MarketSegmentType In UI,Dbt AND MarketSegmentType contains i AND MarketSegmentType eq UI`
-   `SegmentOn != NULL AND SegmentOn In individual,account AND SegmentOn contains ual AND SegmentOn eq Account`
-   `SegmentOn != NULL AND SegmentOn In individual,account AND SegmentOn contains nt AND SegmentOn eq Account`
-   `LastPublishedEndDateTime != NULL`

#### Return Value

Type: [`ConnectApi.CdpSegmentContainerOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-container-output.md)

### `getSegmentsFilteredPaginated(batchSize, offset, orderBy, dataspace, filters)`

Get an ordered and filtered batch of paginated segments in a dataspace.

#### API Version

65.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentContainerOutput getSegmentsFilteredPaginated(Integer batchSize, Integer offset, String orderBy, String dataspace, String filters)`



#### Parameters

- _batchSize_

    - : Type: Integer

      Number of segments to return at one time. Values are from `1` through `200`. For example, specify `20` to return 20 segments.

- _offset_

    - : Type: Integer

      Number of segments to skip before returning results. Specify `0` to skip no segments.

- _orderBy_

    - : Type: String

      Sort order for the result set. Specify a field value followed by an optional sort order, `ASC` or `DESC`. For example, `Name ASC` sorts results by `Name` in ascending order, and `MarketSegmentType DESC` sorts results by `MarketSegmentType` in descending order. Omit `ASC` and `DESC` to return results in ascending order by default.

- _dataspace_

    - : Type: String

      Name of the dataspace in which to perform the action. The user must have permission to the specified dataspace. Specify `default` to use the default dataspace.

- _filters_

    - : Type: String

      Filter the result set to a more narrow scope based on segment attributes. Specify a maximum of 10 filters. Separate each filter by an `AND` logical operator.

      These values are supported:

      -   `LastPublishedEndDateTime` - Not present in the output type. Indicates the end date and time when the segment was last published. Use only the `!=` operator with this value.
      -   `MarketSegmentType` - Matches field `segmentType`.
      -   `Name` - Matches field `disaplyName`.
      -   `SegmentOn` - Matches field `segmentOnApiName`.
      -   `SegmentStatus` - Matches field `segmentStatus`.

      These operators are supported:

      -   `contains` - Search operator for identifying strings or substrings within a field.
      -   `eq` - Equality operator for identifying values that match exactly.
      -   `in` - Comparison operator for determining whether a field matches one or more specified values.
      -   `!=` - Inequality operator for determining values that don't match.

      These are examples of filter parameter specifications:

      -   `Name != NULL AND Name In Seg 01,seg 02 AND Name contains seg AND Name eq seg 01`
      -   `SegmentStatus != NULL AND SegmentStatus In Processing,Active AND SegmentStatus contains ive AND SegmentStatus eq active`
      -   `MarketSegmentType != NULL AND MarketSegmentType In UI,Dbt AND MarketSegmentType contains i AND MarketSegmentType eq UI`
      -   `SegmentOn != NULL AND SegmentOn In individual,account AND SegmentOn contains ual AND SegmentOn eq Account`
      -   `SegmentOn != NULL AND SegmentOn In individual,account AND SegmentOn contains nt AND SegmentOn eq Account`
      -   `LastPublishedEndDateTime != NULL`

#### Return Value

Type: [`ConnectApi.CdpSegmentContainerOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-container-output.md)

### `updateSegment(segmentApiName, input)`

Update a segment.

#### API Version

56.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.CdpSegmentOutput updateSegment(String segmentApiName, ConnectApi.CdpSegmentInput input)`



#### Parameters

- _segmentApiName_

    - : Type: String

      API name of the segment.

- _input_

    - : Type: [`ConnectApi.CdpSegmentInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-cdp-segment.md)

      A `ConnectApi.CdpSegmentInput` class with the updates.

#### Return Value

Type: [`ConnectApi.CdpSegmentOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-cdp-segment-output.md)


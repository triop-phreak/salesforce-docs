---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e33fc6e2f23a692835d3e81a6601afd8076dd7912aa59e7a0463140b4de17aad
title: EnqueuedPosting Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-rcrt-cmpn/enqueuedposting/apex-class-rcrt-cmpn-enqueuedposting.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-class-rcrt-cmpn-enqueuedposting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f52cc89ffa7eb3b7e300eb083b01cf9759e3217736e5706fd0d50e72d468cead
products:
  - Public Sector
---

# EnqueuedPosting Class

Contains the enqueue result for one recruitment posting ID after candidate lead generation is requested.

## Namespace

[rcrt_cmpn](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-namespace-rcrt-cmpn.md)

## Special Access Rules

This class is available in orgs that have the Talent Recruitment Management Specialist Add-on and to users with the **Talent Recruitment Management Specialist Access** permission set.

- **[EnqueuedPosting Constructors](#enqueuedposting-constructors)**

- **[EnqueuedPosting Properties](#enqueuedposting-properties)**

## EnqueuedPosting Constructors

The following are constructors for `EnqueuedPosting`.

- **[EnqueuedPosting()](#enqueuedposting)**

  Creates an instance of the `rcrt_cmpn.EnqueuedPosting` class.

### `EnqueuedPosting()`

Creates an instance of the `rcrt_cmpn.EnqueuedPosting` class.

#### Signature

`public EnqueuedPosting()`


## EnqueuedPosting Properties

The following are properties for `EnqueuedPosting`.

- **[errorMessage](#errormessage)**

  Why the posting wasn't enqueued. Returned when status is SKIPPED or FAILED.

- **[mqMessageId](#mqmessageid)**

  The message ID of the enqueued lead-generation request. Returned when status is ENQUEUED.

- **[recruitmentPostingId](#recruitmentpostingid)**

  The recruitment posting ID from the request.

- **[status](#status)**

  The outcome of the enqueue attempt for the recruitment posting.

### `errorMessage`

Why the posting wasn't enqueued. Returned when status is SKIPPED or FAILED.

#### Signature

`public String errorMessage {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `mqMessageId`

The message ID of the enqueued lead-generation request. Returned when status is ENQUEUED.

#### Signature

`public String mqMessageId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `recruitmentPostingId`

The recruitment posting ID from the request.

#### Signature

`public String recruitmentPostingId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `status`

The outcome of the enqueue attempt for the recruitment posting.

Valid values:

- `ENQUEUED`—The posting was enqueued. Lead generation continues asynchronously.
- `SKIPPED`—The posting wasn't enqueued because it generated leads in the last 24 hours.
- `FAILED`—The posting couldn't be enqueued.

#### Signature

`public String status {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

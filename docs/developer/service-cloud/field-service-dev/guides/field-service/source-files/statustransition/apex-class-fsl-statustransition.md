---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0904df7df768a393319518c249b79b02cf3c0a059ee77e4e631e5faaf56a4a3b
title: StatusTransition Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/statustransition/apex-class-fsl-statustransition.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-statustransition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 696a07ae27d713c867183468a13b6b78a49a961d5c7f06a0f9c8c0d4dd06682e
products:
  - Field Service
---

# StatusTransition Class

Represents a global data transfer object that defines the scheduling of a Service Appointment in the best available time slot based on the applied scheduling policy.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)


## StatusTransition Constructors

The following are constructors for `StatusTransition`.

### StatusTransition(String FromStatus, String ToStatus)

Creates a status transition without profile restrictions. The `AllowedProfiles` property is set to an empty string, allowing all profiles to execute this transition.

#### Signature

`global StatusTransition(String FromStatus, String ToStatus)`

#### Parameters

- _FromStatus_

  - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

    The starting status of the transition.

- _ToStatus_

  - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

    The destination status of the transition.

#### Example

```apex
StatusTransition transition = new StatusTransition('Scheduled', 'In Progress');

```

### StatusTransition(String FromStatus, String ToStatus, String AllowedProfiles)

Creates a status transition with profile restrictions. Only users with profiles matching the IDs in the `AllowedProfiles` string will be able to execute this transition.

#### Signature

`global StatusTransition(String FromStatus, String ToStatus, String AllowedProfiles)`

#### Parameters

- _FromStatus_

  - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

    The starting status of the transition.

- _ToStatus_

  - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

    The destination status of the transition.

- _AllowedProfiles_

  - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

    The comma-separated profile IDs that can execute this transition.

#### Example

```apex
StatusTransition transition = new StatusTransition('Scheduled', 'Completed', '00e1234567890ABCD,00e9876543210ZYXW');

```

## StatusTransition Properties

`StatusTransition` includes the following properties.

### FromStatus

The starting status of the transition. Represents the status from which a Service Appointment can transition.

#### Signature

`global String FromStatus {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

### AllowedProfiles

Comma-separated string of profile IDs that are allowed to make this transition. An empty string indicates no profile restrictions, meaning all profiles can execute the transition.

#### Signature

`global String AllowedProfiles {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

### ToStatus

The destination status of the transition. Represents the status to which a Service Appointment can transition.

#### Signature

`global String ToStatus {get; set;}`

#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

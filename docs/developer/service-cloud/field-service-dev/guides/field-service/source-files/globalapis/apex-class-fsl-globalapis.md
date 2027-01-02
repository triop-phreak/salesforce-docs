---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 507f675d7dbfd654d171c7056daf551f338db3920b050fdcab405436326abf8f
title: GlobalAPIS Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/globalapis/apex-class-fsl-globalapis.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-globalapis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a3a451815dac3c996ee16ee53d0c74e46bfc676d1ea422a5b47ad604177c9cb
products:
  - Field Service
---

# GlobalAPIS Class

Use this class to manage status transitions in Service Appointments. It works with the `StatusTransition` class to define and control which status changes are allowed.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)


## GlobalAPIS Methods

`GlobalAPIS` includes the following static method.

### getAllStatusTransitions

Retrieves all configured status transitions from the system. Fetches all `Service_Legal_Statuses__c` custom settings and converts each record into a StatusTransition object, returning the complete list of transitions.

#### Signature

`global static List<StatusTransition> GetAllStatusTransitions()`

#### Return Value

Type: List[<StatusTransition>](https://developer.salesforce.com/docs/service/field-service-dev/statustransition/apex-class-fsl-statustransition.md)

#### Example

```apex
List<StatusTransition> transitions = GlobalAPIS.GetAllStatusTransitions();
for (StatusTransition transition : transitions) {
    System.debug('From: ' + transition.FromStatus + ' To: ' + transition.ToStatus);
}

```

### addStatusTransition (fromStatus, toStatus)

Adds a new status transition without profile restrictions. This method creates a transition that any profile can execute.

#### Signature

`global static void addStatusTransition(String fromStatus, String toStatus)`

#### Parameters

- _fromStatus_

  - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

    The starting status of the transition.

- _toStatus_

  - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

    The destination status of the transition.

#### Example

```apex
GlobalAPIS.addStatusTransition('Scheduled', 'In Progress');

```

### addStatusTransition (fromStatus, toStatus, allowedProfilesId)

Adds a new status transition with profile-specific restrictions. Only users with profiles in the `allowedProfilesId` set will be able to execute this transition. The profile IDs are converted to a comma-separated string internally.

#### Signature

`global static void addStatusTransition(String fromStatus, String toStatus, Set<String> allowedProfilesId)`

#### Parameters

- _fromStatus_

  - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

    The starting status of the transition.

- _toStatus_

  - : Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

    The destination status of the transition.

- _allowedProfilesId_

  - : Type: Set[<String>](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-methods-system-string.html)

    The destination status of the transition.

#### Example

```apex
Set<String> profiles = new Set<String>{'00e1234567890ABCD', '00e9876543210ZYXW'};
GlobalAPIS.addStatusTransition('Scheduled', 'Completed', profiles);

```

### addStatusTransition (StatusTransition Object)

Adds a new status transition using a StatusTransition object. This is the core implementation method that performs validation and database operations. The method validates that the from and to statuses are different, checks that the transition doesn't already exist, and verifies that both statuses exist in the `ServiceAppointment.Status` picklist. The transition is stored in the `Service_Legal_Statuses__c` custom setting with the name format "FromStatus - ToStatus".

#### Signature

`global static void addStatusTransition(StatusTransition statusTransition)`

#### Parameters

- _statusTransition_

  - : Type: [StatusTransition](https://developer.salesforce.com/docs/service/field-service-dev/statustransition/apex-class-fsl-statustransition.md)

    The transition configuration object containing from status, to status, and optional allowed profiles.

#### Throws

- _Exceptions.GeneralException_

  Thrown when the from status equals the to status, or when a transition with the same from/to combination already exists.

- _SE_DML_Exception_

  Thrown when either the from status or to status does not exist in the ServiceAppointment Status picklist.

#### Example

```apex
StatusTransition transition = new StatusTransition('Scheduled', 'Dispatched', '00e1234567890ABCD');
GlobalAPIS.addStatusTransition(transition);

```

### clearallStatusTransition

Removes all status transition configurations from the system by deleting all `Service_Legal_Statuses__c` records. This is a destructive operation that clears the entire transition configuration. If the custom setting is empty, the method returns without performing any operations. Errors during deletion are caught and logged using `Utils.WriteErrorToLog()`.

#### Signature

`global static void ClearAllStatusTransitions()`

#### Return Value

Type: void

**warning:** This is a destructive operation. All configured status transitions will be permanently deleted.

#### Example

```apex
GlobalAPIS.ClearAllStatusTransitions();

```

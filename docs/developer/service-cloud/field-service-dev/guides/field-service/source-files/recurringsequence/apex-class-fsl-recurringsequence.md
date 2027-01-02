---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a360a91811c566dc3b3ce420e5c4e2437c6796ea41177fc8fb60f80c2622fdc9
title: RecurringSequence Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/recurringsequence/apex-class-fsl-recurringsequence.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/apex-class-fsl-recurringsequence.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 371c5952092a7b026fd5db8e39ec7d6b3d86462357bbe973ac2d6a462206e751
products:
  - Field Service
---

# RecurringSequence Class

Represents the result of using the [`getRecurringAppointmentsSlots`](https://developer.salesforce.com/docs/service/field-service-dev/recurringappointmentsmanager/apex-class-fsl-recurringappointmentsmanager.md#getrecurringappointmentsslots) method to return a pattern of appointments that recur daily, weekly, or monthly.

## Namespace

[FSL](https://developer.salesforce.com/docs/service/field-service-dev/apex-namespace-fsl.md)

## Example

This example shows the contents of a returned RecurringSequence object.

```nolang
global class RecurringAppointmentSlots {
    global ServiceAppointment rootServiceAppointment;
    global List<RecurringSequence> recurringSequences;
}

global class RecurringSequence {
    global List<EncapsulatedResource> participatingResources;
    global List<SchedulingOption> visitSchedulingOptions;
    global List<GradeSlotResult> averageObjectivesGrades;
    global Double sequenceScore;
    global List<TimeInterval> firstPatternOccurrence;
}

```


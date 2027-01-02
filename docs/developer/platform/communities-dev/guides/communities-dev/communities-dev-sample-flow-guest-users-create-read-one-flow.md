---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 411c6fbb3674d4161f23e8d87cb40541cf6b22fad91c63c520a9edee7015bf3b
title: "Sample Flow Without Sharing: Give Guest Users Access to Create and Read Records in One Flow"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-sample-flow-guest-users-create-read-one-flow.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-sample-flow-guest-users-create-read-one-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36c7d4260de3bae6fcafa65988da1e7a1ffd24e247d82b350e19b278db15b584
products:
  - Experiences
---

# Sample Flow Without Sharing: Give Guest Users Access to Create and Read Records in One Flow

In this sample flow, the guest user enters details to report a support issue and the flow creates a case. After the guest user creates the record, a default active user becomes the owner of the record and the guest user doesn’t have direct access to it. The flow then retrieves the new case to get the case’s `CaseNumber` and `Status` fields and displays those fields to the guest user. Because the guest user doesn’t own the record after creation and the flow must retrieve the record, the flow runs without sharing.

**important:** Before you give create and read access to guest users, read [Give Guest Users Access to Read Records](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-give-guest-users-read-access-to-records.md) and [Give Guest Users Access to Create Records](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-give-guest-users-access-to-create-records.md).

![The sample flow with numbered elements](https://developer.salesforce.com/media/communities-dev/guest_users_flow_without_sharing_create_read_numbered.png)

## Flow Configuration

Because the flow creates a record and then retrieves the record without sharing, set the **How to Run the Flow** setting to **System Context Without Sharing—Access All Data**.

## Case Form (1)

The first element in the flow is a screen that displays these input components:

-   A Text component for the company’s name
-   A Name component for the submitter’s name
-   An Email component for the submitter’s email address
-   A Phone component for the submitter’s phone number
-   A Picklist component with option values from the record type’s `Type_Options` field
-   A Picklist component with option values from the record type’s `Reason_Options` field
-   A Text component for the subject of the case
-   A Long Text Area component for the description of the case

## Assignment (2)

The second element assigns the data from the input components to a new `Case` record variable.

## Create Records (3)

The next element is a Create Records element that uses the `Case` record variable to create a Case record. In addition to the information entered by the guest user, set the element configuration to define the case’s origin field as `Web`.

## Get Records (4)

The Get Records element retrieves the new record by its `Id` field that is automatically defined by the Create Records element. The retrieved record is stored in a new `Case` record variable.

## End Screen (5)

The final screen element displays the Case’s `CaseNumber` and `Status` fields from the Get Record element’s `Case` record variable.

**See Also**  


-   [*Salesforce Help*: Which Context Do Flows Run In?](https://help.salesforce.com/articleView?id=flow_distribute_context.htm)
-   [*Salesforce Help*: Flow Elements](https://help.salesforce.com/articleView?id=flow_ref_elements.htm)
-   [*Salesforce Help*: Allow Guest Users to Access Flows](https://help.salesforce.com/articleView?id=rss_flow_guestuser.htm)
-   [*Salesforce Help*: Apex Actions](https://help.salesforce.com/articleView?id=flow_ref_elements_apex_invocable.htm)
-   [*Salesforce Help*: Flows in Transactions](https://help.salesforce.com/articleView?id=flow_concepts_transaction.htm)
-   [*Apex Developer Guide*: InvocableMethod Annotation](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_classes_annotation_InvocableMethod.htm)


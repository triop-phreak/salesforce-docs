---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 022c071592accdb676f21647a0030f291974920e6dd006b554a19885afeaf503
title: "Sample Flow With Sharing: Give Guest Users Access to Read Records"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-sample-flow-with-sharing__give-read-access-to-guest-users.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-sample-flow-with-sharing__give-read-access-to-guest-users.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 508d867eab20048ee4eeab4d6005a21133b5b200debcc326111526bd5bfc8eb6
products:
  - Experiences
---

# Sample Flow With Sharing: Give Guest Users Access to Read Records

In this sample flow, the guest user enters a date range and then views events within that range. The guest user has read access to the records with sharing rules, so the guest user profile determines which fields the flow can access.

**important:** Before you give read access to guest users, see [Give Guest Users Access to Read Records](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-give-guest-users-read-access-to-records.md).

![The sample flow with numbered elements](https://developer.salesforce.com/media/communities-dev/guest_users_flow_with_sharing_read_numbered.png)

## Flow Configuration

Because the guest user has access to the records via sharing rules, set the **How to Run the Flow** setting to **User or System Context—Depends on How Flow is Launched**.

## Enter Date Range (1)

The first element in the flow is a screen that displays start and end date input fields. The element saves the input dates in the variables `Start_Date` and `End_Date`.

## Get Events (2)

The next element is a Get Records query that selects events if they match these criteria:

-   The event’s `StartDateTime` is greater than the `Start_Date` variable.
-   The event’s `EndDateTime` is less than the `End_Date` variable.
-   The event’s `isPrivate` value is `False`.
-   The event’s `isArchived` value is `False`.

The element saves the selected events in the `GetEvents` variable.

## Loop Records (3)

The Loop element loops over each event in the `GetEvents` variable.

Inside the loop, the Assignment element appends each event’s `StartDateTime`, `EndDateTime`, `Subject`, and `Location` to a string.

## Show Events (4)

The final element is a screen that displays the string that contains all the events.

**See Also**  


-   [*Salesforce Help*: Secure Guest Users’ Sharing Settings and Record Access](https://help.salesforce.com/articleView?id=networks_secure_guest_user_sharing.htm)
-   [*Salesforce Help*: Sharing Rules](https://help.salesforce.com/articleView?id=security_about_sharing_rules.htm)
-   [*Salesforce Help*: Which Context Do Flows Run In?](https://help.salesforce.com/articleView?id=flow_distribute_context.htm)
-   [*Salesforce Help*: Flow Elements](https://help.salesforce.com/articleView?id=flow_ref_elements.htm)


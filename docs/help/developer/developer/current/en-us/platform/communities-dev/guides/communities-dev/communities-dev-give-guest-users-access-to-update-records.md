---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: df8f5ab38c0b39092c057a3ef844efdd54c2cd14f7521cca1e030af9eb143631
title: Give Guest Users Access to Update Records
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/communities-dev/guides/communities-dev/communities-dev-give-guest-users-access-to-update-records.md
canonical_url: https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-give-guest-users-access-to-update-records.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8cea6b2c5313c00cd50cd238d20f3ffd8b180966e51cc1e00f5ec127efa68ea0
products:
  - Experiences
---

# Give Guest Users Access to Update Records

To allow guest users to update records, perform the action in the system context without sharing. Before you allow a user to update a record, verify an encrypted token previously provided to the user as a best practice. To ensure that it’s the correct record, verify information about the record, such as its creator.

**note:** The Summer ’20 release added new settings and [updated guidelines](https://help.salesforce.com/articleView?id=networks_guest_policies_timelines.htm) for guest user record access. As of Winter ’21, the guidelines introduced with the Summer ’20 update are enforced. After the Winter ’21 release, you must use the without sharing mode because you can’t use sharing rules to grant guest users update access to records..

## Lightning Components and Guest Users

Lightning components that link directly with an object’s fields automatically perform object permissions and field-level security (FLS) checks to determine whether the components display for the user. If you have the **Secure guest user record access** setting enabled, then you can’t give guest users access to update records. In that scenario, object permission checks that require update permissions fail and the components don’t display.

To use Lightning components to handle guest user input, use variables to set the values of the Lightning components. Then separately associate those variables with the record’s fields in the Apex code. Because this method works around the automatic object permissions and FLS checks, implement your Lightning components with these guidelines:

-   Use server-side code to retrieve the record and verify it’s the record that you want to update before you perform the update.
-   Don’t pass record fields to the client unless you want to display them to the user. Any data you send to the client is public.
-   Don’t pass record IDs to the client. Don’t accept record IDs from the client. To create a unique identifier for a record, encrypt the record ID as a string.
-   Use server-side logic to restrict the update to only the desired fields. Don’t use client-side code to determine server-side behavior.
-   Use server-side logic to validate data from the client before the code performs the update.

**See Also**  


-   [Sample Code Without Sharing: Give Guest Users Access to Create Records and Update Them Later](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-sample-code-guest-users-create-update-later.md)
-   [*Salesforce Developers Wiki*: Enforcing CRUD and FLS](https://developer.salesforce.com/wiki/enforcing_crud_and_fls)
-   [Encrypt Record IDs for Guest Users](https://developer.salesforce.com/docs/platform/communities-dev/guide/communities-dev-record-id-encryption-for-guest-users.md)


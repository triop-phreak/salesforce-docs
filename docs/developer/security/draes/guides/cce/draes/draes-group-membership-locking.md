---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eb61652a95201209707ba33520243a11fa8df954b68f5dfd38c9bbd58d869549
title: Group Membership Locking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/security/draes/guides/cce/draes/draes-group-membership-locking.md
canonical_url: https://developer.salesforce.com/docs/platform/draes/guide/draes-group-membership-locking.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 92f3b803e3c8d2e7863eb1b127bca42e24e3664fd6d93e509bdbbd02a63a2cf2
products:
  - Security
---

# Group Membership Locking

When updating the role hierarchy or group membership in Setup or through the API, customers can occasionally receive a “could not acquire lock” or "Group membership operation already in progress" error and have to repeat the operation. This error occurs because the sharing system locks the tables holding group membership information during updates to prevent incompatible simultaneous updates or timing issues, both of which could lead to inaccurate data about users’ access rights.

Typically, these locks are held only very briefly, so most customers never see a lock conflict error. In some scenarios—such as a change in role triggering a sharing rule recalculation—locks can be held for a longer time, and conflicts can occur.

Customers who experience these locking errors are typically executing large-scale data loads or integrations with other internal systems that are making changes to role and group structure, user assignments to roles and groups, or both. When these processes are running—and a Salesforce admin tries to change a user’s role, or the customer tries to provision a new external user—one of these simultaneous operations might be unable to secure the lock it requires. The most likely time for this failure to occur is during periodic organizational realignment events, such as end-of-year or end-of-quarter processing, where many account assignments and user roles are changing.

Customers can lessen the chance of locking errors by:

-   Scheduling separate group maintenance processes carefully so they don’t overlap
-   Implementing retry logic in integrations and other automated group maintenance processes to recover from a failure to acquire a lock
-   Trying serial processing if using parallel processing leads to locking errors

**note:** You can also receive locking errors if you’re updating the role hierarchy or group membership while running other deployments that also update group membership information or have Apex tests that do so. If you receive locking errors, wait for the deployment operation or Apex tests to finish.

By default, granular locking is enabled, which allows some group maintenance operations to proceed simultaneously if there’s no hierarchical or other relationship between the roles or groups involved in the updates. Admins can adjust their maintenance processes and integration code to take advantage of this limited concurrency to process large-scale updates faster, all while still avoiding locking errors.

The key advantages of granular locking are that:

-   Groups that are in separate hierarchies can be manipulated concurrently.
-   Public groups and roles that don't include territories aren't blocked by territory operations.
-   Users can be added concurrently to territories and public groups.
-   User provisioning can occur in parallel.

    -   External user creation requires locks only if new external roles are being created.
    -   Provisioning new external users in existing accounts occurs concurrently.
-   A single-long running process, such as a role delete, blocks only a small subset of operations.

This table lists all the operations that can occur in parallel. If a specific grouping of operations isn’t listed in the table, then concurrent processing isn’t supported and group membership locking can occur. Note that certain operations, such as reparenting (moving roles within the role hierarchy), still block almost all other group updates.

|Group Operation|Can be Performed Concurrently with...|
|---------------|-------------------------------------|
|Role creation|<ul><li>User role change^1</li><li>Territory reparenting</li><li>Territory deletion</li><li>Territory creation</li><li>Removal of user from territory</li><li>Addition of user to territory</li><li>User provisioning^2</li></ul>|
|Role deletion|<ul><li>Territory reparenting</li><li>Territory deletion</li><li>Territory insertion</li><li>Removal of user from territory</li><li>Addition of user to territory</li></ul>|
|Role reparenting (includes change of customer or partner account owner)|Territory creation|
|Adding user to territory|<ul><li>Role deletion</li><li>Role insertion</li><li>Territory creation</li><li>Addition of user to territory</li><li>User provisioning^3</li></ul>|
|Removing user from territory|<ul><li>Role deletion</li><li>Role insertion</li><li>Territory creation</li><li>User provisioning^3</li></ul>|
|Territory reparenting|<ul><li>Role deletion</li><li>Role insertion</li><li>User provisioning^3</li></ul>|
|Territory deletion|<ul><li>Role deletion</li><li>Role insertion</li><li>User provisioning^3</li></ul>|
|Territory creation|<ul><li>Role reparenting</li><li>Role deletion</li><li>Role insertion</li><li>User role change^1</li><li>Addition of user to territory</li><li>Removal of user from territory</li><li>User provisioning^3</li></ul>|
|Provisioning internal user with an existing role|<ul><li>Role insertion</li><li>User role change^1</li><li>Territory reparenting</li><li>Territory deletion</li><li>Territory creation</li><li>Removal of user from territory</li><li>Addition of user to territory</li><li>User provisioning^3</li></ul>|
|Changing user role (User must not own any customer or partner accounts.)|<ul><li>Role insertion</li><li>Territory insertion</li><li>User provisioning^3</li></ul>|
|Provisioning first customer or partner user under an account|<ul><li>User role change^1</li><li>Territory reparenting</li><li>Territory deletion</li><li>Territory creation</li><li>Removal of user from territory</li><li>Addition of user to territory</li><li>User provisioning^2</li></ul>|
|Creating second customer or partner user under an account|<ul><li>Role insertion</li><li>User role change^1</li><li>Territory reparenting</li><li>Territory deletion</li><li>Territory creation</li><li>Removal of user from territory</li><li>Addition of user to territory</li><li>User provisioning^3</li></ul>|
|Provisioning high-volume Experience Cloud site user|Any group membership operation|
|Changing customer or partner account owner|Territory creation|
|Changing role of a user who owns a customer or partner account|Territory creation|

^1 The user must not own any customer or partner accounts.

^2 Provisioning standard user or external user in an existing role

^3 Provisioning any standard or external user, including the first customer or partner user under an account


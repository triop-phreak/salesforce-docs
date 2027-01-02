---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 888b7a5904d6639fa40bceb8a30c7a266dfd869c02f30961913a88ee58e6032a
title: Assign a License and Permissions to Snapshot Users
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/snapshots/sfdx-dev-snapshots-assign-permset-and-licenses.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-snapshots-assign-permset-and-licenses.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 45bf286313735a48401c1cbd5509eecf0785757342d4d658a26a010d03762dcf
products:
  - Salesforce Platform
---

# Assign a License and Permissions to Snapshot Users

Provide all non-admin Scratch Org Snapshots users with a supported license and access to the required scratch org and snapshot objects. Dev Hub (production org) admins can create and manage snapshots by default.

1.  Log in to your Dev Hub org as the admin user.

2.  Assign to each snapshot user a Salesforce, Salesforce Platform, or Salesforce Limited Access license.

3.  In Setup, create a permission set or select an existing one.

4.  From the permission set’s Object Settings, select **Org Snapshots**, then click **Edit**.


    1.  Under Object Permissions, select **Read**, **Create**, and **Delete**.

    2.  (Optional) Add these object permissions to the permission set.

    -   To allow users to see snapshots that other users create, select **View All Records**.
    -   To allow users to delete snapshots that other users create, select **Modify All Records** (Salesforce license only).

5.  If snapshot users don’t already have access to the required scratch org objects (Scratch Org Info and Active Scratch Orgs) through another permission set, include access to them in this permission set.

6.  Save your changes.

7.  Click **Manage Assignments**, then **Add Assignment**.

8.  Select the users, click **Next**, and optionally set an expiration date.

9.  Click **Assign**, then **Done**.

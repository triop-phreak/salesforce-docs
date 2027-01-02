---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14d8528c06d2beef407b56311e9b4f11aa3223cc25cb4934006296cee32c5305
title: Field Service Org Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/field-service-dev/guides/field-service/source-files/sfs-gs/sfs-gs-lwc-action-org-setup.md
canonical_url: https://developer.salesforce.com/docs/service/field-service-dev/guide/sfs-gs-lwc-action-org-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30bb4845a8f3ac820fd7988150efbdd36f85d7fc900d3be7ee4073d157e36b77
products:
  - Field Service
---

# Field Service Org Setup

Define and assign the required permission sets.

**note:** This step is required for Field Service orgs. If you’re using LWC Offline in the Salesforce mobile app, skip to the next step.

Lightning web components for LWC Offline-enabled mobile apps is an opt-in feature. To enable it for your org, you must define and assign the permissions in the steps provided below. These are required to access and run LWCs within the Field Service mobile app. (While not technically required to develop LWCs, you’ll have a hard time developing components when you can’t run them.)

## Define a Permission Set for Your Org

Create a permission set that applies the permissions required to enable Lightning Data Service for Field Service mobile app users.

1.  From Setup, enter `Permission Sets` in the Quick Find Box and select **Permission Sets**.

2.  Click **New**.

    - For **Label**, enter `Field Service - Lightning Data Service`.
    - For **Description**, enter `Assign to Field Service Mobile users to give them permission to use features that use Lightning Data Service`.
    - For **License**, select **Field Service Mobile**.

3.  Click **Save**.

4.  In the Find Settings box, enter `Lightning SDK for Field Service Mobile` and click it.

5.  Click **Edit**.

6.  Select **Lightning SDK for Field Service Mobile** and save your work.

## Assign the Permission Set to a Mobile User

Assign Lightning Data Service permissions to Field Service mobile app users.

Create your permission set.

1.  From Setup, in the Quick Find box, enter and select **Permission Sets**.

2.  Scroll to the permission set you created, in this case **Field Service - Lightning Data Service**, and click on it.

3.  Click **Manage Assignments**, then **Add Assignments**.

4.  Select the users you’d like to assign this permission set to.

    **note:** You can assign an expiration date at which time the permission set is removed for the selected users. If you want to assign the permission set indefinitely, leave **No expiration date** selected.

5.  Click **Assign**.

6.  On the Assignment Summary screen, click **Done**.

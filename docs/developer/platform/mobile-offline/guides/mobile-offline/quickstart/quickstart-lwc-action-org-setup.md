---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 039d21a092fbe01d57b635dc5b7b61858de5e03b784545ff58ee8eb470e5cebb
title: Field Service Org Setup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/mobile-offline/guides/mobile-offline/quickstart/quickstart-lwc-action-org-setup.md
canonical_url: https://developer.salesforce.com/docs/platform/mobile-offline/guide/quickstart-lwc-action-org-setup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d41822869a748f2e9db19307bdd6e9642aa69d66b176bb9cf8a45469414a36d
products:
  - Mobile App
---

# Field Service Org Setup

Create a permission set with the `Lightning SDK for Field Service Mobile` permission, and assign this permission set to users who develop for or use Lightning web components in the mobile app.

**note:** This step is required for Field Service orgs. If you’re using LWC Offline in the Salesforce mobile app, skip to the next step.

Lightning web components for LWC Offline-enabled mobile apps is an opt-in feature. To enable it for your org, you must create and assign a permission set for your mobile users that includes enabling the `Lightning SDK for Field Service Mobile` permission. This permission set is required to access and run LWCs within the Field Service mobile app. (While not technically required to develop LWCs, you’ll have a hard time developing components when you can’t run them.)

You can use this one permission set for any number of Lightning web components and mobile users.

- **[Define a Permission Set for Your Org](#define-a-permission-set-for-your-org)**


    Create a permission set that applies the permissions required to enable Lightning web components to users with the permission set.

- **[Assign the Permission Set to a Mobile User](#assign-the-permission-set-to-a-mobile-user)**


    Assign the permission set that enables Lightning web components to users who must use or develop LWCs.

## Define a Permission Set for Your Org

Create a permission set that applies the permissions required to enable Lightning web components to users with the permission set.

1.  From Setup, enter `Permission Sets` in the Quick Find Box and select **Permission Sets**.

2.  Click **New**.

    - For **Label**, enter `Field Service - LWC Offline`.
    - For **Description**, enter `Assign to Field Service Mobile users to give them permission to run LWC actions`.
    - For **License**, select **Field Service Mobile**.

3.  Click **Save**.

4.  In the Find Settings box, enter _Lightning SDK for Field Service Mobile_ and click it.

5.  Click **Edit**.

6.  Select the **Lightning SDK for Field Service Mobile** checkbox.

7.  Click **Save**.

## Assign the Permission Set to a Mobile User

Assign the permission set that enables Lightning web components to users who must use or develop LWCs.

1.  From Setup, enter `Permission Sets` in the Quick Find Box and select **Permission Sets**.

2.  Select **Field Service - LWC Offline**, which is the new permission set.

3.  Click **Manage Assignments**.

4.  Click **Add Assignments**.

5.  Select your mobile user’s checkbox.

    For this quick start, the mobile user is **you**.

6.  Click **Assign**.

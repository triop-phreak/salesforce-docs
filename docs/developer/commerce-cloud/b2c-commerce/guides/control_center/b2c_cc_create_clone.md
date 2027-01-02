---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e613f09526ae00a0417be4437c7ec8500c5fd0137991fabdbfd65a663e35ef9
title: Create a Clone of an On-Demand Sandbox
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/control_center/b2c_cc_create_clone.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c_cc_create_clone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34381e80f58b7724b853aa5ee68a27dc078de5a35a2f33a27f96706e471086f5
products:
  - B2C Commerce
---
# Create a Clone of an On-Demand Sandbox

Use Control Center to clone an existing on-demand sandbox.

**note:** To clone an on-demand sandbox, log in to Account Manager and verify you have the role `Sandbox_API_User` with a tenant filter in the format `<realm_id>_sbx`. For example, in the realm `abcd`, you see the `Sandbox_API_User` role with tenant filter `abcd_sbx`.

The source sandbox must be in either a **Running** or **Stopped** state before it can be cloned. Only one clone operation can be initiated at a time from a single sandbox. However, trigger multiple clone operations simultaneously as long as they originate from different source sandboxes within the same realm.

1. Log in to Control Center.
2. Select the realm where you want to create the clone.
3. Click the **Clone** button next to the instance you want to clone.
4. Complete the Clone On-Demand Sandbox form.
   - Set the **Time-to-live (TTL)**.
     - Select the number of hours the cloned sandbox should remain active:
       - 24 (default, minimum allowed for clones)
       - 48
       - 72
       - 168 (1 week)
       - 0 (infinite time - sandbox persists until manually deleted)
   - Set the **Resource Profile**.
     - Select the resource allocation:
       - Medium
       - Large
       - X Large
       - XX Large
         **note:** Select the same profile or a higher profile than the source sandbox. Profile downgrades aren't allowed. The dropdown defaults to the source sandbox's current profile.
   - Set the **Number of Clones**.
     - Select how many clones to create from this source sandbox in a single request:
       - 1 (default)
       - 2
       - 3
       - 4
       - 5
         **note:** Selecting more than 1 creates a batch of clones that share the same TTL, resource profile, and notification settings. Each resulting clone appears as a separate entry in Clone History.
   - (Optional) Configure **Notification Emails**.
     - To receive notifications, enter one or more email addresses, or leave the **Retain Email Addresses** option selected to use the same notification addresses configured for the source sandbox. These settings apply to every clone in the batch.
5. Click **Clone Instance**. As the clone process initiates, the source sandbox status changes to **Cloning**. All actions (start, stop, reset, clone, delete) for the source sandbox are temporarily disabled until cloning completes.

The clone operation begins. Total duration is typically 10–30 minutes, depending on sandbox size and data volume.

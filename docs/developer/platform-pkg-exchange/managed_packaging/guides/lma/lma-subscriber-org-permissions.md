---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cff0d1bb2bbe71e1c82b17018119cdeccef6760142f0a7795f19afc0c6dd68de
title: Assign Permissions to the Subscriber Support Console
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/managed_packaging/guides/lma/lma-subscriber-org-permissions.md
canonical_url: https://developer.salesforce.com/docs/platform/pkg2-dev/guide/lma-subscriber-org-permissions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5d4513cd59b4b04ed31b68aa50704141dfda73ac303913b5be406d2e0438e1e
products:
  - AppExchange
---

# Assign Permissions to the Subscriber Support Console

Create a permission set to provide users access to the Subscriber Support Console.

## Before You Begin

**note:** If you’ve already assigned these permissions via a profile or another permission set, you can skip this task.

1.  From Setup, in the Quick Find box, enter `Permission Sets`, and select **Permission Sets**.

2.  Click **New** and enter your permission set information.

3.  On the Permission Set Overview page, locate the Apps section, and select **Visualforce Page Access**.


    1.  Click **Edit**.

    2.  Add **sfLma.LoginToPartnerBT** and **sfLma.SubscriberSupport** to the list of Enabled Visualforce pages, and then click **Save**.

4.  On the Permission Set Overview page, locate the System section, and select **System Permissions**. Click **Edit**.


    1.  Select **Log in to Subscriber Organization**, and click **Save**.

5.  From Setup, in the Quick Find box, enter `Profiles`, and select **Profiles**.


    1.  Click **Edit**.

    2.  Under Custom App Settings, select **License Management App**.

    3.  Under Custom Tab Settings, locate the Subscribers tab and select **Default On**.

    4.  Click **Save**.

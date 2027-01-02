---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b72ed5cd98a3a907bc604016068d984cc11187bedd557556de0b01aee6d6182
title: Server Upgrade - Verify Licensing Status
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58575d4fef3bc1bf4b721b089dd208f911729a322cd375bcae1124e5798ba448
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Verify Licensing Status

Prior to upgrading Tableau Server, review the product keys that are currently installed and compare them to the product keys, maintenance expiration, and licence expiration end dates that are listed in the Tableau Customer Portal.

It is important that all expiration and end dates associate with product keys are up-to-date before you upgrade.

**Step 1: View licence expiration information**.

Run the following command to view all licenes that are installed on your Tableau Server installation:

tsm licenses list

The [tsm licences list](https://help.tableau.com/v0.0/server/en-gb/cli_licenses_tsm.htm#TSMLicenseList) command returns all licences, each with a number of fields. For upgrade, you need to make note of two fields:

- For each subscription licence, make note of the date in the LIC EXP field. LIC EXP displays the date that the licence expires and Tableau Server will stop working.
- For each legacy perpetual key, make note of the MAINT EXP field. MAINT EXP displays the date that the maintenance contract for the Tableau Server deployment expires.

Step 2: Compare licence expiration dates from TSM to your licences in [Tableau Customer Portal](http://customer.tableausoftware.com/).

**Step 3: If required, update licences**.

If your TSM maintenance date is not current or the expiration date will occur soon or is not the same as the date listed in the Tableau Customer Portal, refresh the licence.

To refresh the licence:

1. If the computer where you are running Tableau Server has been configured to connect to the internet through a forward proxy, follow the procedure in the topic, [Configure Product Key Operations with Forward Proxy](https://help.tableau.com/v0.0/server/en-gb/activate_proxy.htm), before continuing.
2. Open TSM in a browser:
    
    http://<tsm-computer-name>:8850
3. Click **Configuration** and Licensing and click Refresh All:
    
    ![Licensing configuration page that displays a list of Tableau Server licences and their expiry dates.](/tableau/next/en-gb/server/en-gb/Img/licensing.png)

If this does not update the maintenance or expiration end date but the Tableau Customer Portal does show more current end dates, please contact [Tableau Technical Support](http://www.tableau.com/en-gb/support/request).

Reactivating the product key will be part of the upgrade process.

Continue to [Server Upgrade - Verify Accounts](https://help.tableau.com/v0.0/server/en-gb/server-upgrade-prepare-verify-accounts.htm).
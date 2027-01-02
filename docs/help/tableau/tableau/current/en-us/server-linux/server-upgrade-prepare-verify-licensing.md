---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 260d95ec1063601c2cba8c2f1e8d2569e2a71f4238e226f90c8bc715ed9a6b46
title: Server Upgrade - Verify Licensing Status
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15b7e3ed9e3c4bee362b7799db31b05b82d94e1fb0a630657636ae0cfbd5c928
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Verify Licensing Status

Prior to upgrading Tableau Server, review the product keys that are currently installed and compare them to the product keys, maintenance expiration, and license expiration end dates that are listed in the Tableau Customer Portal.

It is important that all expiration and end dates associate with product keys are up-to-date before you upgrade.

**Step 1: View license expiration information**.

Run the following command to view all licenses that are installed on your Tableau Server installation:

tsm licenses list

The [tsm licenses list](https://help.tableau.com/current/server-linux/en-us/cli_licenses_tsm.htm#TSMLicenseList) command returns all licenses, each with a number of fields. For upgrade, you need to make note of two fields:

- For each subscription license, make note of the date in the LIC EXP field. LIC EXP displays the date that the license expires and Tableau Server will stop working.
- For each legacy perpetual key, make note of the MAINT EXP field. MAINT EXP displays the date that the maintenance contract for the Tableau Server deployment expires.

Step 2: Compare license expiration dates from TSM to your licenses in [Tableau Customer Portal](http://customer.tableausoftware.com/).

**Step 3: If required, update licenses**.

If your TSM maintenance date is not current or the expiration date will occur soon or is not the same as the date listed in the Tableau Customer Portal, refresh the license.

To refresh the license:

1. Open TSM in a browser:
    
    http://<tsm-computer-name>:8850
2. Click **Configuration** and Licensing and click Refresh All:
    
    ![Licensing configuration page that displays a list of Tableau Server licenses and their expiration dates.](/tableau/current/en-us/server-linux/en-us/Img/licensing.png)

If this does not update the maintenance or expiration end date but the Tableau Customer Portal does show more current end dates, please contact [Tableau Technical Support](http://www.tableau.com/support/request).

Reactivating the product key will be part of the upgrade process.

Continue to [Server Upgrade - Verify Accounts](https://help.tableau.com/current/server-linux/en-us/server-upgrade-prepare-verify-accounts.htm).
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3851921f528ff02cdc4ee1ef27db24425637b5a2da8adbdaf62fe2661125d01f
title: Server Upgrade - Verify Licensing Status
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server/en-us/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5db97879618492343688836a9b54985ab09a33ee55aaf3803105fd8da54f934
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[Skip to main content](#main-content)

# Server Upgrade - Verify Licensing Status

Prior to upgrading Tableau Server, review the product keys that are currently installed and compare them to the product keys, maintenance expiration, and license expiration end dates that are listed in the Tableau Customer Portal.

It is important that all expiration and end dates associate with product keys are up-to-date before you upgrade.

**Step 1: View license expiration information**.

Run the following command to view all licenses that are installed on your Tableau Server installation:

tsm licenses list

The [tsm licenses list](https://help.tableau.com/current/server/en-us/cli_licenses_tsm.htm#TSMLicenseList) command returns all licenses, each with a number of fields. For upgrade, you need to make note of two fields:

- For each subscription license, make note of the date in the LIC EXP field. LIC EXP displays the date that the license expires and Tableau Server will stop working.
- For each legacy perpetual key, make note of the MAINT EXP field. MAINT EXP displays the date that the maintenance contract for the Tableau Server deployment expires.

Step 2: Compare license expiration dates from TSM to your licenses in [Tableau Customer Portal](http://customer.tableausoftware.com/).

**Step 3: If required, update licenses**.

If your TSM maintenance date is not current or the expiration date will occur soon or is not the same as the date listed in the Tableau Customer Portal, refresh the license.

To refresh the license:

1. If the computer where you are running Tableau Server has been configured to connect to the internet through a forward proxy, follow the procedure in the topic, [Configure Product Key Operations with Forward Proxy](https://help.tableau.com/current/server/en-us/activate_proxy.htm), before continuing.
2. Open TSM in a browser:
    
    http://<tsm-computer-name>:8850
3. Click **Configuration** and Licensing and click Refresh All:
    
    ![Licensing configuration page that displays a list of Tableau Server licenses and their expiration dates.](/tableau/current/en-us/server/en-us/Img/licensing.png)

If this does not update the maintenance or expiration end date but the Tableau Customer Portal does show more current end dates, please contact [Tableau Technical Support](http://www.tableau.com/support/request).

Reactivating the product key will be part of the upgrade process.

Continue to [Server Upgrade - Verify Accounts](https://help.tableau.com/current/server/en-us/server-upgrade-prepare-verify-accounts.htm).
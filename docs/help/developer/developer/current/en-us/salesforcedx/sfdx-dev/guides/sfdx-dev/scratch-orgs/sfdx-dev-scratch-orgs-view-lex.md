---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ebefd913a35f47996964027f5d2927b3bf8fb3d3efae58c2da34944bd1237b47
title: Manage Scratch Orgs from the Dev Hub Org
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs-view-lex.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-scratch-orgs-view-lex.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3870e4827afc20a53d77ec3b5b772cf20ccb170e606be88f5d0f2c4c1d6f9a22
products:
  - Salesforce Platform
---

# Manage Scratch Orgs from the Dev Hub Org

You can view and delete your scratch orgs and their associated requests from the Dev Hub org.

In the Dev Hub org, the ActiveScratchOrg standard object represents the scratch orgs that are currently in use. The ScratchOrgInfo standard object represents the requests that were used to create scratch orgs and provides historical context.

1.  Log in to the Dev Hub org as the System Administrator or as a user with the Salesforce DX permissions.

2.  From the App Launcher, select **Active Scratch Orgs** to see a list of all active scratch orgs.

    To view more details about a scratch org, click the link in the Number column.

3.  To delete an active scratch org from the Active Scratch Orgs list view, choose **Delete** from the dropdown.

    Deleting an active scratch org doesn’t delete the request (ScratchOrgInfo) that created it, but it does free up a scratch org so that it doesn’t count against your allocations.

4.  To view the requests that created the scratch orgs, select **Scratch Org Infos** from the App Launcher.

    To view more details about a request, click the link in the Number column. The details of a scratch org request include whether it's active, expired, or deleted.

5.  To delete the request that was used to create a scratch org, choose **Delete** from the dropdown.

    Deleting the request (ScratchOrgInfo) also deletes the active scratch org.

**See Also**

- [Add Salesforce DX Users](https://developer.salesforce.com/docs/platform/sfdx-setup/sfdx-setup-add-users.md)

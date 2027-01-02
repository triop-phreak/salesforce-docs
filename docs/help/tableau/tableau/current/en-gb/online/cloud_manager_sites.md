---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee37f1f7b3cd6638dca3055876f48e65de67d7acdd7c0525b336713e0deba120
title: Add, Rename, Delete or Activate Sites
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/en-gb/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c634cf83a1c196888b70f6865626414a061d677cb268942087f207efb79308f8
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[Skip to main content](#main-content)

# Add, Rename, Delete or Activate Sites

In Tableau Cloud Manager (TCM), the sites you manage correspond to the Tableau Cloud sites within your organisation. By default, a tenant contains up to three sites, but this capacity increases with different licence types – up to ten sites with an [Enterprise](https://help.tableau.com/current/online/en-gb/to_tab_enterprise_features.htm) licence and a maximum of 50 with a [Tableau+](https://help.tableau.com/current/online/en-gb/to_tab_plus_features.htm) licence.

**Note:** Multi-Site Pilot Program customers aren’t eligible to manage multiple sites using Tableau Cloud Manager. For more information about feature availability, contact your Tableau account representative.

The Sites page contains data for each site in your tenant, including site location, user count and storage usage. TCM allows you to manage sites and users, but doesn't extend to the governance of content and site settings. These capabilities are reserved for users with the site administrator role, who have the necessary access and permissions at the site level.

This topic walks you through the steps to add new sites and modify existing ones in TCM.

## Add sites

As a cloud administrator, you can expand your organisation's capabilities within Tableau Cloud by adding new sites. Tableau recommends creating sites when you must manage a unique set of users and their content separately from others. Consider creating a site for the following scenarios:

- **Environment Separation:** To differentiate between development, testing and production environments.
- **Project Isolation:** For projects that require confidentiality or are independent of existing projects.
- **Regional Requirements:** When expanding to new regions or to comply with specific data residency and privacy laws.

To add a site, follow these steps:

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. On the Sites page, click New Site.
3. Complete the fields in the New Site dialog:
    
    ![](/tableau/current/en-gb/online/en-gb/Img/tcm_sites_new.png)
    
    1. **Site name:** A name for the Tableau Cloud site. The site name can be the name of your organisation or for a specific team, such as Sales or Marketing. Providing a descriptive name allows users to quickly understand the intended purpose of the site.
        
        - Must be unique within Tableau Cloud Manager (TCM) and the Tableau Cloud pod hosting the tenant.
        - Can only contain Unicode letters, numbers and the characters `!@$%*.?-_,'()&/:#`.
        - Must not exceed 80 characters.
    2. **Site URI:** The uniform resource identifier (URI) that users enter to sign in to the site.
        
        - Must be unique across all Tableau Cloud pods.
        - Can only contain letters (`A-Z`, `a-z`), numbers (`0-9`), hyphens (`-`) or underscores (`_`).
        - Must begin and end with a letter or number.
    3. **Site location:** The region or pod where the Tableau Cloud site is hosted. We suggest selecting the closest location to your user base.
    4. **Initial site administrator:** Email address of the initial site administrator. To access analytics and settings for the site, add yourself as the initial site administrator. Other site administrators can be added later.
4. Review the values and click Create.

The initial site administrator receives an email with steps to sign in to the site. For more information, see [Sign In to Tableau Cloud](https://help.tableau.com/current/online/en-gb/to_signin.htm).

### Modify site authentication

Site authentication is only configurable by site administrators, directly at the site level. If you're a cloud administrator, you must also have site administrator privileges to change authentication settings. For more information, see [Configure authentication for Tableau Cloud sites](https://help.tableau.com/current/online/en-gb/cloud_manager_auth.htm#configure-site-auth).

### Unable to add new site

When adding a site to your tenant, you see the following error:

_‘Site couldn’t be created because there is no available capacity. Edit the default site limits or customise the cloud limits and try again.’_

This issue can occur when there isn’t enough minimum capacity available to create the new site. Every site on the tenant requires a minimum allocation of capacity to run. To resolve this issue, review the table for minimum capacity limits (which are defined by Tableau) and make more capacity available for the new site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Capacity type</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Minimum capacity limit</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extract concurrency</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extract API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Subscription concurrency</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Publish API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flow concurrency</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL&nbsp;Data Service API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisations (if licensed with capacity-based model)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse digests (if licensed with capacity-based model)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

To make more capacity available, consider moving capacity from other sites to make more unallocated capacity available.

1. Sign in to [Tableau Cloud Manager](https://cloudmanager.tableau.com/) as a cloud administrator.
2. In the left-navigation pane, go to the Capacities page.
3. On the Capacities page, click the Customise Site Limits button.
4. Identify the site and capacity types that have capacity that you can make available.
5. Enter a value or select the down arrow button next to the capacity type to reduce the capacity limit.
6. When done, click Save.

After you have made some capacity available by customising the capacity limits, add the new site again. For more information about adding sites, see [Add, Rename, Delete or Activate Sites](#).

## Rename sites

You can rename sites to reflect organisational changes. Renaming a site updates the site uniform resource identifier (URI), which invalidates existing site references.

**Important:** Changing a site name is a disruptive process that affects access to all site content. After the change, instruct site administrators and users to update their bookmarks, embedded views and external apps with the new site URI.

Rename a test site first to understand the impact. Testing verifies that your links and apps work, and gives you time to prepare users before you rename production sites.

To rename a site, follow these steps:

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. On the Sites page, select the site you want to rename.
3. Click the Actions menu or ellipsis icon (**...**) and select Rename.
4. Complete the fields in the Rename Site dialog:
    
    1. **New site name:** The new name for the Tableau Cloud site.
        
        - Must be unique within Tableau Cloud Manager (TCM) and the Tableau Cloud pod hosting the tenant.
        - Can only contain Unicode letters, numbers and the characters `!@$%*.?-_,'()&/:#`.
        - Must not exceed 80 characters.
    2. **New site URI:** The new URI that users enter to sign in to the site. This URI updates automatically to match the new site name, but you can enter a custom value.
        
        - Must be unique across all Tableau Cloud pods.
        - Can only contain letters (`A-Z`, `a-z`), numbers (`0-9`), hyphens (`-`) or underscores (`_`).
        - Must begin and end with a letter or number.
5. Review the values and click Rename.

## Delete sites

Deleting a site deactivates it immediately and schedules it for deletion after 30 days. During this time, the site is inaccessible to users, but you can reactivate it at any time within the 30-day period. Before proceeding with deletion, ensure that site administrators have notified content owners to back up all necessary workbooks and data sources. Site deletion is irreversible after the 30-day period, and all published content will be permanently removed.

**Note:** In the event that you accidentally delete a site, allow up to 24 hours for the operation to complete before attempting to reactivate the site.

To delete a site, follow these steps:

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. Navigate to the Sites page and select the tick box next to the site you want to delete.
3. Click the Actions menu or ellipsis icon (**...**) and select Delete.
4. In the confirmation dialog, click Delete. A notification appears, indicating that the site is scheduled for deletion.

After a site is scheduled for deletion, it reflects a "Delete Pending" status and is removed from the Sites page in Cloud Manager upon deletion. To view the remaining days before deletion, hover over the information icon in the Status column.

![](/tableau/current/en-gb/online/en-gb/Img/tcm_sites_delete_info.png)

## Activate sites

Cloud administrators can activate a site scheduled for deletion within the 30-day period to prevent permanent removal and ensure continued availability.

To activate a site, follow these steps:

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. Navigate to the Sites page and select the tick box next to the site you want to activate.
3. Click the Actions menu or ellipsis icon (**...**) and select Activate.
4. In the confirmation dialog, click Activate.

After a site is activated, it reflects an "Active" status and will be accessible to users again. Activating the site preserves all existing workbooks and data sources without any changes.

### User activation and site roles

When activating a site, users are restored to the roles they held before the site was scheduled for deletion. If there aren’t enough licences available, such as when other sites consume licences during the suspended state, users are added until the available licence count is exhausted. Any remaining users are unlicensed on the site.

To license the affected users, adjust site role limits across sites. For more information, see [Manage Site Role Limits](https://help.tableau.com/current/online/en-gb/cloud_manager_site_role_limit.htm).
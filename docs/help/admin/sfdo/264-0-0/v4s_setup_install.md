---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62d12e49812798d63df6dbe7067c9304cf6eb40c4b98c030e95fea3a2076293f
title: Install or Upgrade Volunteers for Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/v4s_setup_install.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_install.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4df1112eaf6ad314a6cb6918857bc02a390e1ab4b616e689ebf14d4ce94511dd
description: Check your existing implementation to determine whether to install or upgrade Volunteers for Salesforce.
products:
  - Nonprofit
release: "264"
---
# Install or Upgrade Volunteers for Salesforce

Check your existing implementation to determine whether to install or upgrade Volunteers for Salesforce.

- **[How to Check if You Have Volunteers for Salesforce](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_install.htm&release=264.0.0&type=5)**  
    Not sure if you have Volunteers for Salesforce? Learn how to check.
- **[Get Ready Before You Install Volunteers for Salesforce](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_install.htm&release=264.0.0&type=5)**  
    If you're installing Volunteers for Salesforce yourself into an existing org, do these required steps before installation. If you're upgrading from an earlier version, check that you've met all these prerequisites.
- **[Install the Volunteers for Salesforce Standalone Package](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_install.htm&release=264.0.0&type=5)**  
    If you're installing Volunteers for Salesforce in an existing Salesforce org, whether for the first time or to upgrade from an earlier version, download and install the Volunteers for Salesforce standalone package.
- **[If You Are New to Salesforce and NPSP](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_install.htm&release=264.0.0&type=5)**  
    Just getting started with Salesforce? We've got some simple steps to help you get set up.

## How to Check if You Have Volunteers for Salesforce

Not sure if you have Volunteers for Salesforce? Learn how to check.

1. Navigate to your Salesforce org.
2. Click Setup.
3. Search "Installed Packages" using the Quick Find.
4. Click **Installed Packages.**

If Volunteers for Salesforce is installed, it will appear in the Installed Packages.

## Get Ready Before You Install Volunteers for Salesforce

If you're installing Volunteers for Salesforce yourself into an existing org, do these required steps before installation. If you're upgrading from an earlier version, check that you've met all these prerequisites.

- **[Enable Required Permissions for the User Installing the Package](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_install.htm&release=264.0.0&type=5)**  
    The user who installs Volunteers for Salesforce must have certain permissions, which are typically already part of the System Administrator profile. If a non-admin needs these permissions, enable them using either profiles or permission sets.
- **[Compare Usage of Roll-Up Summary Fields to Limits](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_install.htm&release=264.0.0&type=5)**  
    Check the Campaign and Contact objects to see how many roll-up summary fields are already being used. Volunteers for Salesforce introduces more roll-up summary fields, which can cause your org to exceed per-object limits and prevent installation.

### Enable Required Permissions for the User Installing the Package

The user who installs Volunteers for Salesforce must have certain permissions, which are typically already part of the System Administrator profile. If a non-admin needs these permissions, enable them using either profiles or permission sets.

- "Create" permission for the Account object
- "Create" permission for the Contact object
- "Create" permission for the Campaign object (already enabled if "Marketing User" is selected on the user's User Detail page)
- "Download AppExchange Packages" permission

If you're new to managing user permissions, we recommend learning more in the [Control Access to Objects](https://trailhead.salesforce.com/modules/data_security/units/data_security_objects) unit in Trailhead. This part of the Data Security module shows you how to use profiles and permission sets.

### Compare Usage of Roll-Up Summary Fields to Limits

Check the Campaign and Contact objects to see how many roll-up summary fields are already being used. Volunteers for Salesforce introduces more roll-up summary fields, which can cause your org to exceed per-object limits and prevent installation.

Before you install, check your usage and limits, and ask Salesforce Support to increase limits as needed.

  
| Object | Roll-Up Summary Fields Allowed (by default) | Roll-Up Summary Fields Installed with V4S |
| --- | --- | --- |
| Campaign | 25 | 5 |
| Contact | 25 | 3 |

1. In Setup, click the **Object Manager** tab.
2. From the list of objects, select **Campaign**.
3. Click **Object Limits**.
4. Check Usage and Limit numbers for Rollup Summary Fields.
    
    ![Roll-up summary field usage and limits](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/rollup_field_limits.png)
5. Check the same numbers for the Contact object.

## Install the Volunteers for Salesforce Standalone Package

If you're installing Volunteers for Salesforce in an existing Salesforce org, whether for the first time or to upgrade from an earlier version, download and install the Volunteers for Salesforce standalone package.

1\. Navigate to the [Volunteers for Salesforce Installer](https://install.salesforce.org/products/v4s).

2\. Click **Install Volunteers for Salesforce - View Details.**

![Install Volunteers for Salesforce - View Details button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-volunteers_for_salesforce-264-0-0-production-enus/4cd568ef-27ff-40b6-b5ec-b1ba6baac2ae/volunteers_for_salesforce/images/metadeploy.png)

3\. If you're not logged in already, you'll be prompted to log in.

4\. Follow installation instructions.

## If You Are New to Salesforce and NPSP

Just getting started with Salesforce? We've got some simple steps to help you get set up.

1. Visit the Salesforce.org [trials page](https://www.salesforce.org/npsp-trial/).
2. Fill out the form and click **Submit**.
3. Once you have the credentials for your org, log in and [Install Volunteers for Salesforce](https://help.salesforce.com/s/articleView?id=sfdo.v4s_setup_install.htm&release=264.0.0&type=5 "Check your existing implementation to determine whether to install or upgrade Volunteers for Salesforce.") .
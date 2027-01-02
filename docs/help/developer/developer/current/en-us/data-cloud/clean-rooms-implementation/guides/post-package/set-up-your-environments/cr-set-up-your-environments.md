---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 082e3c48f66a6134e6f148903dabdda2aad31246aff80894ba20da5e68011631
title: Set Up Your Environments
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/clean-rooms-implementation/guides/post-package/set-up-your-environments/cr-set-up-your-environments.md
canonical_url: https://developer.salesforce.com/docs/data/clean-rooms-implementation/guide/cr-set-up-your-environments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 16b8520522f57cf249df6b9991f192258f8ac8a0b66619c6458451b5a834d9b5
products:
  - Data 360
---
# Set Up Your Environments

Set up the Salesforce orgs that you use to build, package, and validate your data kit. Separate orgs keep a failed build or test from affecting the org that owns your package.

**important:** Build and retrieve in the builder org, own packages and versions in the packaging/dev hub org, and install and validate in the test org. Don't combine these roles.

You work with four Salesforce environments.

- **Collaboration org:** The Data 360 org whose identity you embed in the clean room package. You don't build the package here. Instead, you copy its identifiers (Home Org ID, Tenant Endpoint, and My Domain URL). Consumers send collaboration requests to this org. AWS Clean Rooms partners skip this org. If you don't have a collaboration org, contact your D360 Ecosystem Team.
- **Builder org (doesn't expire):** The org where you author your data kit. You register your namespace here, create the clean room package, and add the package to a standard data kit.
- **Packaging/Dev Hub org (doesn't expire):** A Developer Edition org that owns your managed package. It compiles the metadata from your builder org into an installable package version.
- **Test org (expires in 30 days):** A temporary org that simulates a consumer environment. You install the package version here to confirm that it deploys and works before you submit it for review. If the test org expires before you finish testing, ask your D360 Ecosystem Team for a new one.

**REQUIRED EDITIONS**

Available in: Enterprise Edition. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

| User Permissions Needed      |                      |
| ---------------------------- | -------------------- |
| To set up your environments: | System Administrator |

## Create an Environment Tracker

Copy these tables into a shared team spreadsheet before you start. The tracker holds the IDs that later tasks require.

| **Role** | **CLI alias** | **Username** | **Salesforce org ID** | **Expiration** |
| --- | --- | --- | --- | --- |
| Builder | builder-org |  |  | Doesn't expire |
| Packaging/Dev Hub | packaging-org |  |  | Doesn't expire |
| Test | test-org |  |  | 30 days |

**Collaboration org details**

| **Home org ID** | **Tenant Endpoint** | **Current My Domain URL** |
| --- | --- | --- |
|  |  |  |

**Package and assessment tracker**

| **Package ID (0Ho)** | **Package-version creation request ID (08c)** | **Subscriber Package Version ID (04t)** | **Installation URL** | **Test status** | **Assessment status** |
| --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |

Record only usernames and identifiers. Don't store passwords, access tokens, refresh tokens, session IDs, installation keys, recovery codes, or other secrets in this guide or a shared spreadsheet.

## Gather Collaboration Org Details

Collect the values that identify your collaboration org. You enter them when you configure the clean room package, so consumers can send collaboration requests to the correct org.

**note:** Skip this task if you use AWS Clean Rooms.

From your Data 360 collaboration org, record these values in the environment tracker.

| **Clean Room Package Builder Field** | **Value to Enter** | **Where to Find It** |
| --- | --- | --- |
| Org ID | Home Org ID | Data Cloud Setup, Data Cloud Setup Home, Your Home Org Details |
| Offcore Tenant ID | Tenant Endpoint | Data Cloud Setup, Data Cloud Setup Home, Your Home Org Details |
| My Domain URL | Current My Domain URL, including https:// | Setup, Company Settings, My Domain |

## Get Builder and Test Org Access

Request the orgs where you build and validate the data kit.

1. Identify the Salesforce admin who owns the development environments.
2. Send the admin's email address to your D360 Ecosystem Team. The team sends you two emails with details of your builder and test orgs.
3. Verify both environments and set a password for each.
4. Record the Builder and Test usernames and org IDs in the environment tracker. Don't record passwords or tokens.

## Get a Packaging Org

Create the long-term org that owns your managed package and package versions. This org is your Dev Hub. Don't use the builder org as the packaging org.

1. Go to [Salesforce Developers](https://developer.salesforce.com/).
2. Select **Try for Free**.
3. Sign up for a new org. This org is your packaging org and doesn't expire.
4. Verify the org, and set its password from the email that you receive.
5. Record the packaging org's org ID in the environment tracker.

**important:** The packaging org must persist long term. Log in regularly to prevent deactivation because of inactivity.

## Request Packaging Org Activation

Ask the D360 Ecosystem Team to turn on the permissions that Dev Hub and second-generation managed packages need. You can't turn on Dev Hub until the team completes this task.

1. Send the packaging org's org ID to your Data 360 ecosystem team through the partner portal. The team turns on `partnerorganization`, `realmmaster`, and `cdpscratchorg` permissions in your org.
2. Wait for confirmation that the required packaging org permissions are active.

## Set Up User Permissions in the Builder and Test Orgs

Assign the permission set for working with Data 360. You don't need to do this in the packaging org.

To access Data Cloud Setup, you need the Salesforce admin profile and the Data Cloud Architect permission set. For permission set details, see [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm).

1. From Setup, enter `Users` in the Quick Find box, and select **Users**.
2. Select your username.
3. In Permission Set Assignments, select **Edit Assignments**.
4. Add the Data Cloud Architect permission set, and select **Save**.
5. Confirm that Data Cloud appears in Permission Set License Assignments.

## Set Up Data 360 in the Builder and Test Orgs

Turn on Data 360 in the builder and test orgs. The data kit and clean room package features need Data 360 to be active. You don't need to turn on Data 360 in the packaging org. For the standard flow, see Set Up and Turn On Data 360.

1. Refresh the page, go to Data Cloud Setup, and then Data Cloud Setup Home.
2. Scroll down, and select **Get Started**.
3. Wait until Data 360 is active in both orgs.


If you see a red connectivity error banner and no Get Started button, follow the cleanup and reset instructions at the bottom of the Data Cloud Setup Home page.


You're done when the environment tracker lists your three orgs, the Ecosystem Team confirms packaging org activation, and Data 360 is active in the builder and test orgs.

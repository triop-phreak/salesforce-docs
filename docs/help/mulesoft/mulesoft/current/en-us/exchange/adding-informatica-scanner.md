---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ea65c2fa05f1ebf728886b4722088b1bce8ddfb9a167c5173584daa19baa501d
title: Adding a Scanner for Informatica Cloud Data Governance and Catalog
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/exchange/adding-informatica-scanner.md
canonical_url: https://docs.mulesoft.com/exchange/adding-informatica-scanner
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 59bf76518c0b22ccc84fb39d378dab95164cd01ba7e4da3948ab16af76473575
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
---
product: Exchange
---

# Adding a Scanner for Informatica Cloud Data Governance and Catalog

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add a scanner to discover, import, and sync data services from Informatica Cloud Data Governance and
Catalog (CDGC). You add the scanner in Exchange and view the imported data assets in the enhanced
MuleSoft experience from the **Data** catalog. Then you can govern the data services and use them in
other applications.

The Informatica CDGC scanner imports data services from the catalog sources that are registered in
CDGC.

When the scanner runs, it imports and normalizes this information from CDGC:

- Dataset names, schemas, and owners

- Classifications and regulatory tags, such as PII, PHI, confidential, GDPR, HIPAA, and PCI

- Data quality scores and freshness metrics

- Business glossary terms, classification rules, and asset-to-term associations, including
  field-level PII tags

## Before You Begin

Make sure that you have:

- An Informatica Intelligent Cloud Services (IICS) account with CDGC enabled and access to the
  catalog sources that you want to scan.

- At least one CDGC catalog source, such as a Snowflake connection. The scanner imports the
  datasets, classifications, glossary terms, and quality metrics in the catalog source as data
  services.

- The IICS username and password for the account that the scanner uses. The scanner authenticates
  against the pod for the region that you select, and then exchanges the credentials for a session
  token.

- The region where your IICS organization is hosted:

  <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Region</strong></th><th><strong>Pod</strong></th></tr></thead><tbody><tr><td><p>North America</p></td><td><p>NA</p></td></tr><tr><td><p>EMEA</p></td><td><p>EM</p></td></tr><tr><td><p>United Kingdom</p></td><td><p>UK</p></td></tr><tr><td><p>Asia Pacific and Japan</p></td><td><p>AP</p></td></tr><tr><td><p>Canada</p></td><td><p>NA</p></td></tr></tbody></table>

- A role on the IICS account that has the privileges in
  [Configure Informatica Privileges](#configure-privileges).

## Configure Informatica Privileges

If you’re the Informatica admin who sets up the account for the scanner, use a Custom Admin role
that can create and manage users and groups in CDGC. Use this role to create the scanner’s service
user or to hand off the account.

Informatica has both privileges and permissions:

- **Privileges** are rights at the feature level and the asset-type level, such as the Create, Read,
  Update, and Delete settings for each asset type. You bundle privileges into a role, and then
  assign the role to a user or group. This topic covers privileges.

- **Permissions** control access to an individual object, such as a catalog source, project, or
  folder. This topic doesn’t cover permissions.

To create a user or group, a Custom Admin needs Read access to the User, Group, and Role assets.
Without this access, Informatica can’t populate the list of roles to assign, and the user or group
isn’t created.

Grant these privileges to the Custom Admin role.

<table><colgroup><col> <col> <col> <col> <col></colgroup><thead><tr><th><strong>Asset Type</strong></th><th><strong>Create</strong></th><th><strong>Read</strong></th><th><strong>Update</strong></th><th><strong>Delete</strong></th></tr></thead><tbody><tr><td><p>Group</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p>User</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td><td><p>Yes</p></td></tr><tr><td><p>Role</p></td><td><p>No</p></td><td><p>Yes</p></td><td><p>No</p></td><td><p>No</p></td></tr></tbody></table>

The Role asset needs only Read access because the admin assigns existing roles and doesn’t create
new ones.

To grant the privileges:

1.  Log in to the Informatica Administrator portal at
    `[https://<pod>.informaticacloud.com/identity-service/home](https://\<pod\>.informaticacloud.com/identity-service/home)`.
    Replace `<pod>` with the pod for your region: `dm-us`, `dm-em`, `dm-uk`, `dm-ap`, or `dm-na`.

2.  Select the Custom Admin user or group.

3.  Assign the role that has the privileges in the previous table. Make sure that the Role asset is
    set to Read.

4.  Save your changes.

For more information, see the [Informatica documentation](https://docs.informatica.com/).

## Add a Scanner for Informatica CDGC

1.  Verify that you’re in the business group where you want to add the scanner.

2.  From the sidebar in Exchange, click **Scanners**.

3.  Enter a name for the scanner.

4.  From **Scanner Run Configuration**, complete these fields or options:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field/Option</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Run Schedule</strong></p></td><td><p>Select a frequency and time.</p></td></tr><tr><td><p><strong>Sync Review</strong></p></td><td><p>Select an option: <strong>Ask to review</strong> or <strong>Auto-resolve</strong>.</p></td></tr></tbody></table>

5.  From **Connection Configuration**, complete these fields:

    <table><colgroup><col> <col></colgroup><thead><tr><th><strong>Field</strong></th><th><strong>Value</strong></th></tr></thead><tbody><tr><td><p><strong>Provider</strong></p></td><td><p>Select <strong>Informatica</strong>.</p></td></tr><tr><td><p><strong>Platform</strong></p></td><td><p>Select <strong>Informatica CDGC</strong>.</p></td></tr><tr><td><p><strong>Service Type</strong></p></td><td><p><strong>Data</strong> is selected by default.</p></td></tr><tr><td><p><strong>Authentication Method</strong></p></td><td><p><strong>Username and Password</strong> is selected by default.</p></td></tr><tr><td><p><strong>Region</strong></p></td><td><p>Select the region where your IICS organization is hosted, such as <strong>North America (NA pod)</strong>.</p></td></tr><tr><td><p><strong>Username</strong></p></td><td><p>Enter the IICS username.</p></td></tr><tr><td><p><strong>Password</strong></p></td><td><p>Enter the IICS password.</p></td></tr></tbody></table>

6.  Click **Test Connection**.

    If the connection fails, review the **Connection Configuration** settings. Update the settings,
    and then test the connection again.

7.  To send email notifications:

    1.  Select **Advanced Settings** and turn on **Send Email Notifications**.

    2.  Enter an email address.

8.  Click **Add Scanner**.

## View the Imported Data

You add the Informatica CDGC scanner in Exchange, but you view the imported data in the enhanced
MuleSoft experience from the **Data** catalog.

To view the imported data:

1.  In Exchange, click **enhanced MuleSoft experience** at the top of the page.

2.  In **Portfolio**, open the **Data** catalog.

    After the scanner runs, the imported data services appear in this catalog.

3.  To view the details of a data service, click its name.

    The details page has these tabs:

    - **Overview** shows the description and key details, such as the catalog source name, type,
      owner, and last updated time.

    - **Hierarchy** shows the contents of the catalog source as a tree of source, database, schema,
      table, and column. If CDGC classifies a column, the column shows a sensitivity label, such as
      **Sensitive PII**, **PII**, or **Medium**.

## Troubleshooting

If you can’t create a user or group in Informatica, check these items in order:

1.  The role grants Read access to the Role asset. This missing access is the most common cause of
    the problem. Without it, Informatica can’t show the roles to assign to the new user or group.

2.  The role grants Read access to the User and Group assets.

3.  The role is assigned to the admin user or group. A role has no effect until it’s assigned, even
    if it’s set up correctly.

## See Also

- [Informatica Scanners](https://docs.mulesoft.com/exchange/informatica-scanners)

- [Discovering and Cataloging External Services with Scanners](https://docs.mulesoft.com/exchange/discovering-and-importing-external-agents)

- [Managing Scanners In Exchange](https://docs.mulesoft.com/exchange/managing-scanners)

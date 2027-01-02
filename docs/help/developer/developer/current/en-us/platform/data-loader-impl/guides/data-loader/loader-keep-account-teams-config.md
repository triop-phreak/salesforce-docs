---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e56433177d6aafabaa43f1bb530f637cd309597ff2b290838e1437e98740bcb2
title: Keep Account Teams
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/loader-keep-account-teams-config.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-keep-account-teams-config.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18c53c8b7f657e53889d0546e27bc08f4e6797924cfc3b088f7ed5783033cde8
products:
  - Salesforce Platform
---

# Keep Account Teams

Configure Data Loader to keep Account Teams when mass updating Account Owners.

## Before You Begin

To keep Account Teams intact when mass-updating account owners

1.  Use Data Loader version 56.0.3 or later.
2.  Close Data Loader. It's important to make the following changes only with Data Loader closed.
3.  Open the config.properties file.

    The config.properties file is in the configs default configuration directory, which is installed in these locations.

    -   macOS: /Users/{userName}/dataloader/version/configs
    -   Windows: C:\Users\{userName}\dataloader\version\configs
4.  In the config.properties file, set the property `sfdc.useBulkApi=false`
5.  In the config.properties file, set the property `process.keepAccountTeam=true`
6.  Save and close the config.properties file.
7.  To start Data Loader, double-click the Data Loader icon on your Desktop or in your Applications folder.

## Next Steps

**note:** To keep Account Teams intact, the uploaded .csv file must have the same value for all Current Account owner records. Likewise, the New Account Owner records must all have the same value. Otherwise, the operation fails and the Account Owners are not updated. For example, if the current Account owner of all records is "John Doe" and the new Account owner of all records is "Jane Smith" in a csv file, the operation succeeds if there are no other issues. However, if all records have "John Doe" as the current Account owner and the new Account owner of all but one record is "Jane Smith", the operation fails.


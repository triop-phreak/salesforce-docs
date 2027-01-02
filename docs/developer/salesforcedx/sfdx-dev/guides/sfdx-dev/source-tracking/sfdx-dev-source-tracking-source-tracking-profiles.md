---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d230530eff1acea64f3d2e1b921a89f6798ed70fd5f8b83bce472397a13fe1f
title: Retrieve Changes to Profiles with Source Tracking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/source-tracking/sfdx-dev-source-tracking-source-tracking-profiles.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-source-tracking-source-tracking-profiles.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abd3ab1f9bd7841d14a471c7f5028fa6c633833daa77f6c1a29281c7f44e2e68
products:
  - Salesforce Platform
---

# Retrieve Changes to Profiles with Source Tracking

Retrieving profiles behaves a little differently with source tracking.

**important:** In general, we recommend that you use permission sets instead of profiles. Profiles aren’t consistent across orgs, and the source files that are retrieved and deployed depend on the org type, the tracking state, and other metadata in the operation. If you decide to continue using profiles, we recommend that you exclude them when you deploy or retrieve by adding them to the `.forceignore` file.

Without source tracking, retrieving profiles only returns some profile information. Retrieving profiles returns information about profiles that pertains to other items specified in the `package.xml` file.

For example, retrieving profiles with this `package.xml` file returns profile permissions for the MyCustomField\_\_c custom field on the Account object.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
  <members>Account.MyCustomField__c</members>
  <name>CustomField</name>
 </types>
 <types>
  <members>*</members>
  <name>Profile</name>
 </types>
 <version>50.0</version>
</Package>
```

With source tracking, retrieving profiles returns profile information pertaining to anything else specified in the `package.xml` file plus any components getting tracked by source tracking. That includes any entity for which a change exists between your local project and the org.

For example, say you create a custom field on the Opportunity object called OppCustomField\_\_c in your local environment. Source tracking detects the change and reports it. Now you retrieve profiles using the same `package.xml` file as you did when source tracking was off.

```nolang
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
  <members>Account.MyCustomField__c</members>
  <name>CustomField</name>
 </types>
 <types>
  <members>*</members>
  <name>Profile</name>
 </types>
 <version>50.0</version>
</Package>
```

Even though the `package.xml` file doesn’t reference OppCustomField\_\_c, because source tracking is tracking the new custom field, your retrieve returns profile permissions for both the MyCustomField\_\_c custom field on the Account object and the OppCustomField\_\_c on the Opportunity object.

For more information about retrieving profiles, see the [Profile metadata type](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_profile.htm) in the _Metadata API Developer Guide_.

**note:** Although source retrieves don’t include `package.xml` files, retrieve requests return profile information pertaining to everything reported by source tracking.

**See Also**

- [_Salesforce Help_: Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_overview.htm&type=5)
- [How to Exclude Source When Syncing](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-exclude-source.md)

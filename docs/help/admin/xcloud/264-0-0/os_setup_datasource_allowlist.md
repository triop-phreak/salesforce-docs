---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8742348a9751a3f48ce81b09ff137d3c49b4d877cdb5fb48d6c26026b0047c71
title: Set Up the Object Allowlist for External User Queries in Omnistudio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_setup_datasource_allowlist.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_setup_datasource_allowlist.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9fb5f1120aba6d6ed0540fe5f62068802b523ae12ebc55b1f7ac294e30773655
description: Specify which objects Experience Cloud guest users and authenticated community or portal users can query when custom components send SOQL or SOSL through the Omnistudio HandleData() and HandleDataCards() methods, so that external users reach only the data that your site needs.
products:
  - Omnistudio
release: "264"
---
# Set Up the Object Allowlist for External User Queries in Omnistudio

Specify which objects Experience Cloud guest users and authenticated community or portal users can query when custom components send SOQL or SOSL through the Omnistudio HandleData() and HandleDataCards() methods, so that external users reach only the data that your site needs.

When a guest, community, or portal user's browser sends a SOQL query or SOSL search to the Omnistudio `HandleData()` or `HandleDataCards()` method, Omnistudio checks every object that the query references against the `OmniStudioGuestAllowedObjects` allowlist. If any object isn't on the allowlist, the method returns null. This applies to custom components, and to any other component, that builds the query on the client and sends it through these methods.

Enforcement is on by default. Until you add objects to the allowlist, external users can't query any object through these methods. Internal users aren't affected. Data Mappers, Integration Procedures, Apex Remote actions, and REST data sources aren't affected.

Allowed queries run in user mode. The external user's object permissions, field-level security, and sharing rules apply, so a guest user sees only what the guest user profile allows.

These security and code objects are always blocked for external users, even if you add them to the allowlist:

- `ApexClass`
- `ApexTrigger`
- `ApexPage`
- `ApexComponent`
- `AuthProvider`
- `ConnectedApplication`
- `Certificate`
- `NamedCredential`
- `PermissionSet`
- `PermissionSetAssignment`
- `Profile`
- `SetupEntityAccess`

**When the Allowlist Doesn't Apply**

The allowlist doesn't apply to a Flexcard whose SOQL or SOSL data source is saved on the card. When the Flexcard runs on a site page, the browser sends only the card key, and Omnistudio runs the saved query on the server. Standard components, such as Flexcards, Omniscripts, Integration Procedures, and Data Mappers, don't need allowlist entries to run. Saved queries run as the guest or portal user, so the user's object permissions, field-level security, and sharing rules decide which data appears. To prevent external users from seeing an object's data, remove that access from the guest or portal profile. The allowlist doesn't control it.

**Allowlist Entry Rules**

- Use the object API name, not the label. For example, enter Product2, not Product.
- For custom objects, include \_\_c. For objects in a managed package, also include the namespace prefix, for example, vlocity\_ins\_\_InsurancePolicy\_\_c.
- Separate objects with commas. Entries aren't case-sensitive, and spaces around commas are ignored.
- Wildcards aren't supported. Enter each object by name.
- Include every object that the query references: the object in the FROM clause, objects reached through relationship fields such as Owner.Name (User), objects in child subqueries, and every object in a SOSL RETURNING clause.
- The allowlist applies to the whole org, including every custom component on every Experience Cloud site that calls HandleData() or HandleDataCards().

## Add the Allowlist in Orgs with an Omnistudio License That Use the Standard Data Model

1. From Setup, in the Quick Find box, enter Omni Interaction Configuration, and then select **Omni Interaction Configuration**.
2. If EnforceCardDatasourceSecurity is listed, make sure its value is set to true. If the setting isn't listed, enforcement is on.
    
    Don't turn off EnforceCardDatasourceSecurity. Turning off enforcement makes setup objects accessible to external users.
3. If EnforceCardDatasourceSecurity is not listed in the Omni Interaction Configuration page, click **New Omni Interaction Configuration**.
4. In the Label field, enter EnforceCardDatasourceSecurity.
5. In the Value field, enter true.
6. Save your changes.
7. Click **New**.
8. In the Label and Name fields, enter OmniStudioGuestAllowedObjects.
9. In the Value field, enter the API names of the objects that your site components query, separated by commas. For example, to let external users query accounts, contacts, and cases, enter Account,Contact,Case.
10. Save your changes.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)

Tip If you aren't sure which data model your org uses, check which page exists in Setup. Orgs on the standard data model have **Omni Interaction Configuration**. Orgs on the custom data model have the **General Settings** custom setting.

## Add the Allowlist in Orgs Without an Omnistudio License or Orgs That Use the Custom Data Model

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. Click **G** and find General Settings.
3. If EnforceCardDatasourceSecurity is listed, make sure its value is set to true. If the setting isn't listed, enforcement is on.
    
    Don't turn off EnforceCardDatasourceSecurity. Turning off enforcement makes setup objects accessible to external users.
4. If EnforceCardDatasourceSecurity is not present in the General Settings page, click **Manage** and then click **New**.
5. In the Name field, enter EnforceCardDatasourceSecurity.
6. In the Value field, enter true.
7. Save your changes.
8. Click **New**.
9. In the Name field, enter OmniStudioGuestAllowedObjects.
10. In the Value field, enter the API names of the objects that your site components query, separated by commas. For example, enter Account,Contact,Case.
11. Save your changes.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_tip.png)

Tip If you aren't sure which data model your org uses, check which page exists in Setup. Orgs on the standard data model have **Omni Interaction Configuration**. Orgs on the custom data model have the **General Settings** custom setting.

## Give External Users Access to the Allowed Objects and Fields

Allowed queries and saved Flexcard data sources run as the external user, so update the guest user profile and your community user profiles or permission sets. To find the guest user profile, in Experience Builder, go to Settings > General.

1. Grant Read access to each object on the allowlist.
2. Grant field-level Read access to every field that the query selects or filters on. If the user can't see a field, the whole query can fail.
3. Make sure that sharing settings, guest user sharing rules, or sharing sets give the user access to the records.

## Test as an External User

1. To test as a guest user, open the site in a private or incognito browser window.
2. To test as an authenticated user, log in as a test community user.
3. Confirm that each component shows the expected data.
    
    To see which method a component uses, turn on browser network tracing. A saved Flexcard data source calls doEncryptedDatasourceWithMetadata, and the allowlist doesn't apply. A client-built query calls handleData, and the allowlist applies.

External users can now query the allowed objects through the HandleData() and HandleDataCards() methods, within the limits of their object permissions, field-level security, and sharing access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/images/icon_note.png)

Note If your custom components call HandleData() or HandleDataCards() directly, make sure they handle an empty response, a null response, or an error, and show a message instead of a broken page.

## Troubleshooting

  
| Problem | Potential Cause | Resolution |
| --- | --- | --- |
| A custom component shows no records for external users but works for admins | The component sends a client-built query through HandleData() or HandleDataCards(), and the object isn't on the allowlist | Add every object that the query references to OmniStudioGuestAllowedObjects. |
| A Flexcard shows data to guest or portal users even though OmniStudioGuestAllowedObjects is empty | The Flexcard's SOQL or SOSL data source is saved on the card, so the allowlist doesn't apply | This behavior is expected. To limit what external users see, remove object and field access from the guest or portal profile, and review sharing rules. Keep EnforceCardDatasourceSecurity set to true, because it still protects HandleData() and HandleDataCards(). |
| A component is still empty after you add the main object | A related object, such as User through Owner, or an object in a child subquery isn't on the allowlist | Check every relationship field and every inner SELECT, and add those objects. |
| An error about field or object access | The query passed the allowlist check, but user mode blocked it | Grant object Read access and field-level Read access to the guest or community profile. |
| Fewer records than expected | Sharing rules now apply to the user | Review guest user sharing rules or community sharing sets. |
| A search or lookup shows an error | The SOSL search has no RETURNING clause, or a RETURNING object isn't on the allowlist | Add a RETURNING clause, and add each RETURNING object to the allowlist. |
| Entries don't take effect | An object label was used instead of the API name, or the namespace or \_\_c is missing | Use exact API names, for example, vlocity\_ins\_\_InsurancePolicy\_\_c. |
---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3a35ec0c9aff535677343848b8e29360b6e3472af86544c1fb25bfa98da315c8
title: Considerations for Data Cloud One in a Sandbox Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_sandboxes.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_sandboxes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba18ecbead1ce27ffd3037afb770c7de88432f4ad91b69347fa1336d120ca8d2
description: Avoid common mistakes by reviewing these considerations before setting up a Data Cloud One cluster. You can’t use Data Cloud One to connect a sandbox org to a production org.
products:
  - Data 360
release: "264"
---
# Considerations for Data Cloud One in a Sandbox Org

Avoid common mistakes by reviewing these considerations before setting up a Data Cloud One cluster. You can’t use Data Cloud One to connect a sandbox org to a production org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

To create a Data Cloud One sandbox, activate the Ingestion API connector and make sure the remote\_connection\_full-sync\_feed and remote\_connection\_incremental-sync\_feed data streams are active.

## What Copies to a Sandbox and What Doesn't

These items are copied to sandbox orgs.

- Data 360 and Data Cloud One Companion Org licenses
- Data 360 metadata

These items aren't copied to sandbox orgs. Manually add or create them.

- Data 360 data
- Data Cloud One companion connections

Because Data 360 data isn’t copied into your sandbox orgs, we recommend populating your sandbox orgs with sample data. Using a small set of representative data lets you save on data processing costs while testing your configurations.

## Companion Sandbox Hydration Eligibility

When you connect an eligible companion sandbox to an existing home sandbox, Data Cloud One automatically hydrates inherited metadata without requiring metadata cleanup on the companion sandbox. Companion sandboxes created or refreshed from an active, connected production companion org support metadata hydration automatically.

A companion sandbox isn't eligible for metadata hydration in these scenarios:

- **Sandboxes created before Winter ‘27:** Companion sandboxes created before Winter ‘27 can’t be hydrated. If you have a sandbox created before Winter ‘27, refresh the companion sandbox from production to make it eligible, or use the metadata cleanup tool in Setup before connecting.
- **Multiple sandboxes from the same production org:** You can connect only one companion sandbox from a given production companion org to a single home sandbox in a hydrated manner. If you connect more than one companion sandbox from the same production org to the same home sandbox, only the first companion sandbox can hydrate. To connect additional companion sandboxes from that production org to the same home sandbox, run the metadata cleanup tool on the additional sandboxes before connecting.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)
    
    Note You can connect multiple companion sandboxes to the same home sandbox if each was created from a different production companion org. Each connection can hydrate. The one connection limit applies only to sandboxes from the same production companion org.
- **Cloned sandboxes:** Companion sandboxes created by cloning another sandbox don’t support metadata hydration. Hydration requires a sandbox created or refreshed directly from an active production companion org. To connect a cloned sandbox, run the metadata cleanup tool on it before connecting, or create a new sandbox directly from the production companion org to use metadata hydration.

## Best Practices for Setup and Maintenance

- **Create or refresh Home and Companion sandboxes as close together in time as possible.**
    
    The closer together they're created or refreshed, the smaller the chance of metadata drift between them when hydrating companion sandboxes.
- **Establish Data Cloud One companion connections immediately after creation of the sandboxes.**
    
    For metadata hydration, connecting right after creation further reduces the likelihood of metadata drift.
- **Don't delete Data 360 metadata on the Home sandbox org before connecting sandboxes of its companion orgs.**
    
    Duringcompanion hydration, deleting home sandbox metadata first causes metadata drift, requiring you to manually delete conflicting entities before the connection can complete.
- **Manually activate Data 360 on your Home org sandbox.**
    
    Data 360 doesn’t turn itself on in sandbox orgs. To turn it on, go to Data Cloud Setup Home.
- **Disconnect companion sandbox orgs from home before refreshing them.**
    
    Refreshing a sandbox generates a new sandbox org with its own org ID, which breaks existing Data Cloud One connection without removing them cleanly. Log in to the home sandbox org, navigate to **Data Cloud Setup Home**, and disconnect the companion sandbox org before initiating the sandbox refresh. After the refresh completes, re-establish the connection.
- **Match production org licenses.**
    
    If you license Data Cloud One companion orgs after setting up sandboxes, add the Data Cloud One Companion Org license to your sandbox by [matching production licenses](https://help.salesforce.com/s/articleView?id=xcloud.overview_licenses_and_sandbox.htm&type=5&language=en_US).

## Cost Considerations in Data 360 One Sandbox Orgs

When you use Data 360 data services or other services that consume credits, credits are decremented from your production Home org’s consumption cards. Usage is discounted in sandbox orgs.

#### See Also

- [_Salesforce Help_: Create a Sandbox in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_sandbox_create.htm&release=264.0.0&type=5 "Develop, test, and train on Data 360 without affecting your production org. Data 360 supports all sandbox types—Developer, Developer Pro, Partial Copy, and Full Copy—but provisions only metadata. Even when you create Partial Copy or Full Copy sandboxes, your production data stays protected. No data is replicated to Data 360 sandboxes.")
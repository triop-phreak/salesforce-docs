---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 117e5db0f3015972372894fc6166859739d5f5112f2da4fb269628bc2be42c10
title: Redeploy Metadata After Modifying the Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_guided_transfer_redeploy.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_redeploy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 655475d6db19eddb5958dc39db0e6a39af7e6c2fc08cd13dbb5241b5b2bdc13a
description: When you add, change, or remove objects and attributes in Marketing Cloud Personalization, redeploy your metadata to update Data 360.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Redeploy Metadata After Modifying the Data Model

When you add, change, or remove objects and attributes in Marketing Cloud Personalization, redeploy your metadata to update Data 360.

When redeploying metadata, keep these considerations in mind.

- You can redeploy metadata as often as you need to.
- Redeploying the metadata adds only missing components. It never creates duplicates or deletes anything from Data 360.
- Removed fields and disabled or deleted objects stay in Data 360 with their data, so segments and activations that use them continue to work. Later deployments still succeed, including deployments that add objects or fields. If you add a removed object or field back later, it shows as **Pre-existing**.
- To remove a component permanently, confirm that nothing depends on it, and then delete it manually in Data 360.
- Data 360 supports adding events to a web connector but not removing them. When you disable or delete a catalog object that has a web engagement event, its event stays on the web connector, even if you delete the object’s other components in Data 360. The remaining event doesn’t affect deployments.
- If you deploy into a different data space, the deployment creates a separate set of objects in that data space instead of updating your existing objects.

The deployment applies added objects, added fields, and changed field types in different ways.

 
| Action | Result |
| --- | --- |
| Adding an object | The deployment creates the object’s data stream, DLO, and DMO, and maps them. For a catalog object, the deployment also adds the object’s engagement event to your existing web connector and waits for Data 360 to finish before mapping it, which can take a few minutes. To capture web interactions with the new object, update your sitemap, and then convert and send it again. |
| Adding a field | The deployment adds the field to the object’s data stream and DMO and updates the mapping. These components show **Updated**. Existing data isn’t changed. |
| Changing a field type | The deployment never changes the type of an existing Data 360 field. The field update shows **Failed**, and the deployment skips updates to the DMO’s mapping and relationships. The DMO and its data aren’t changed. To resolve the Failed status, change the attribute back to its original type, or create an attribute with a new name, and then redeploy. |

To redeploy metadata after making changes in Marketing Cloud Personalization:

1. On the **Guided Transfer** page, in the **Deploy** step, select the same data space that you deployed into before, and then click **Deploy Metadata**.
2. Review the status of each component in the deployment log.
    
     
    | Status | Meaning |
    | --- | --- |
    | Created | The component is new. |
    | Updated | New fields or events were added to the component. |
    | Pre-existing | The component is already up to date. |
    | Failed | No changes were applied. Components that depend on it aren’t deployed and also show Failed. All other components still deploy. |

#### See Also

- [Deploy Your Marketing Cloud Personalization Metadata to Data 360](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_deploy.htm&release=264.0.0&type=5 "Deploy your Marketing Cloud Personalization metadata to create the Data 360 connections, data streams, and data model objects that receive your dataset’s data, including the web connector that your converted sitemap requires.")
- [Data 360 Objects Created by the Metadata Deployment](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_guided_transfer_objects.htm&release=264.0.0&type=5 "Review the connections, data streams, and data model objects (DMOs) that a guided transfer metadata deployment creates in Data 360. Some objects are created only when you include the Amazon S3 connection or enable specific catalog types.")
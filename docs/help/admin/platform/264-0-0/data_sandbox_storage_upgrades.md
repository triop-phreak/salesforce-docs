---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20e4957e25f75b1342d139f266d7dd83ac0db895984877d86d2e2dd61e52e9c1
title: Sandbox Data Storage Upgrades
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/data_sandbox_storage_upgrades.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.data_sandbox_storage_upgrades.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0d9f80ba53cfed7219dbea471ee215acaf4a72bd27ca7db495def005c1978b4
description: Upgrade the data storage of new or existing Developer or Developer Pro sandboxes, which supports developing and testing with larger data sets.
products:
  - Salesforce Platform
release: "264"
---
# Sandbox Data Storage Upgrades

Upgrade the data storage of new or existing Developer or Developer Pro sandboxes, which supports developing and testing with larger data sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d16192e73">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16192e73 ">To view a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16192e73 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16192e73 ">To create, refresh, activate, and delete a sandbox:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16192e73 ">Manage Dev Sandboxes (Developer or Developer Pro only) or Manage Sandboxes (all
            sandbox types)</td>

        </tr>
      </tbody>
    </table>

The current data storage limits for Developer and Developer Pro sandboxes don’t always provide enough flexibility for developers who are building solutions that require larger amounts of data. By default, Developer sandboxes have 200 MB of storage, while Developer Pro sandboxes have 1 GB of storage. This lack of storage can block your development and testing work. When storage begins to run out, you either have to clean up your sandbox manually by deleting data, or upgrade to a higher license type. With extra storage, you can spend more time developing innovations for your customers and less time deleting data to free up space in your developer sandboxes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-deploy_sandboxes-264-0-0-production-enus/365e2433-cc60-41ce-957f-6df6739855d2/images/icon_note.png)

Note Not available for Partial Copy and Full sandboxes.

## What Counts Against Data Storage?

Entities defined as [Metadata Types](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_types_list.htm) are not storage counted in any org, including sandboxes. Everything else is storage counted. See Salesforce Help: [Data and File Storage Allocations](https://help.salesforce.com/s/articleView?id=xcloud.overview_storage.htm&type=5&language=en_US) to see what counts against data and file storage.

## How Do Storage Upgrades Work?

Sandbox data storage upgrades enable you to double the data storage to 400 MB for Developer sandboxes, or 2 GB for Developer Pro sandboxes. Sandbox storage upgrades are fixed values and can’t be modified by Salesforce Customer Support. You can apply only one storage upgrade per sandbox.

To upgrade a sandbox’s storage, you must have an available storage upgrade license. Here are the options for applying a storage upgrade:

- Creating or refreshing a sandbox: Sandboxes Setup page
- Upgrading storage for an existing sandbox: Sandbox Detail page

A cloned sandbox always contains the same amount of storage as the source sandbox. If a source sandbox has additional storage, then the cloned sandbox has additional storage. If a storage upgrade isn’t available, then you can’t clone the sandbox.

## How Many Storage Upgrades Will I Get?

If you purchase a sandbox add-on, you get the same number of storage upgrade licenses as Developer sandboxes. Existing customers automatically get storage upgrade licenses provisioned to their production orgs. If you’re a Communications Cloud, Media Cloud, or Energy and Utilities Cloud customer, you can contact Salesforce Support to request additional storage upgrade licenses. You can use the storage upgrade license to increase storage for either a Developer or Developer Pro sandbox.

  
| Add-On | Number of Developer Sandboxes | Number of Storage Upgrade Licenses |
| --- | --- | --- |
| Developer Pro | 5 | 5 |
| Partial Copy | 10 | 10 |
| Full | 15 | 15 |

## Can I Manage Sandbox Storage Using the API?

Yes. You can manage storage upgrades programmatically using Tooling API.

- SandboxInfo (create or refresh)
- SandboxProcess (post-creation)

## Can I Add Data Storage to an Existing Sandbox?

Yes, if you have an available storage upgrade. From Setup, find and select **Sandboxes**. Click the sandbox name to open the Sandbox Details page, then click **Edit**.

## Can I Upgrade Storage for a Cloned Sandbox?

Not when you initially clone it. A cloned sandbox always contains the same amount of storage as the source sandbox, whether you’re creating it or refreshing an existing cloned sandbox. The Sandboxes Setup page preselects the storage option that matches the source sandbox; consequently, you can’t upgrade or downgrade storage. If you clone a sandbox with a storage upgrade, the cloned sandbox also has upgraded storage.

After you clone the sandbox, you can edit it to add a storage upgrade, if available.

If you don’t have an available storage upgrade license, you can’t clone a sandbox with upgraded storage, or add storage to it after cloning. Contact your Salesforce account executive to purchase additional sandboxes and storage add-ons.

## Can I Downgrade Storage?

No, you can’t downgrade storage in an existing sandbox. For non-cloned sandboxes, you can free up a storage upgrade license by selecting the default data storage capacity during a sandbox refresh. However, you can’t change the storage for a cloned sandbox during creation or refresh.

During a refresh, any work performed in the existing sandbox is lost. Be sure to back up any important data you want to retain, and then you can reimport it after the refresh.

## Where Can I See How Many Storage Upgrades Are Available?

When you create or refresh a sandbox, you can see how many upgrade licenses are used and remaining next to the Upgrade Storage button. When editing a sandbox, if you have available upgrade licenses, you can see this information next to the Upgrade Storage button. If you don’t have any storage upgrades, the button is hidden.

## How Can I Obtain Additional Storage Upgrades?

If you’re a Communications Cloud, Media Cloud, or Energy and Utilities Cloud customer, you can contact Salesforce Support to request additional storage upgrade licenses. For all other customers, contact your Salesforce account executive to purchase additional sandboxes and storage add-ons.

## Storage Upgrade Quick Look

Here’s a high-level quick look at the different sandbox operations and under which circumstances you can upgrade sandbox storage.

   
| Sandbox Operation | Does Source Sandbox Have Storage Upgrade? | Does Org Have Available Storage Upgrade Licenses? | Can I Upgrade the Data Storage? |
| --- | --- | --- | --- |
| Create | N/A | No | Storage upgrade unavailable |
| Create | N/A | Yes | Storage upgrade available |
| Clone | No | No | Upgrade option preselected to match source sandbox |
| Clone | No | Yes | Upgrade option preselected to match source sandbox |
| Clone | Yes | No | Can’t clone sandbox until a storage upgrade is available |
| Clone | Yes | Yes | Upgrade option preselected to match source sandbox |
| Edit | N/A | No | Storage upgrade option unavailable |
| Edit | N/A | Yes | Storage upgrade option available |

#### See Also

- [Create a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_create.htm&release=264.0.0&type=5 "When you create a sandbox, Salesforce copies the metadata from your production org to a sandbox org. What data gets copied depends on the sandbox type.")
- [Refresh Your Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_refresh.htm&release=264.0.0&type=5 "Refreshing a sandbox updates its metadata from the source org. If the sandbox is a clone or if it uses a sandbox template, the refresh process updates the org’s data and its metadata. The org ID of the sandbox changes each time it’s refreshed.")
- [Clone a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_clone.htm&release=264.0.0&type=5 "When you clone a sandbox, its data and metadata are copied to the new sandbox. If included in the source sandbox, entity history and Chatter are copied for only Full sandboxes. A cloned sandbox uses the same license type as its source org. For example, to clone a Full sandbox you must have a Full sandbox license available.")
- [_Tooling API_: SandboxInfo](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_sandboxinfo.htm)
- [_Tooling API_: SandboxProcess](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_sandboxprocess.htm)
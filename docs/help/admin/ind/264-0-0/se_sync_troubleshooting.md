---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d02a431f6361b4b76e4abe6f35b30a70a786fca5d21154625127671f07854429
title: Troubleshooting Sync Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/se_sync_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.se_sync_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27cfe0e07b6e2bd74d3a40f266e3ecbba966e5584f259bec0096a10b4af49968
description: Here’s a list of troubleshooting steps you can use to resolve sync errors.
products:
  - Consumer Goods
release: "264"
---
# Troubleshooting Sync Errors

Here’s a list of troubleshooting steps you can use to resolve sync errors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Agentforce 1</strong>, <strong>Einstein 1</strong>, <strong>Enterprise</strong>, and
              <strong>Unlimited</strong> editions with Consumer Goods
              Cloud Retail Execution and Agentforce for Consumer Goods Cloud add-on
              licenses.
            </p>
          </td>

        </tr>
      </tbody>
    </table>

 
| For Log Message | Action |
| --- | --- |
| Named query execution failed,Stage: Download descriptor, Error Originates From:CLIENT | Check if the Named Query is referring to valid objects and columns. |
| Named query execution failed,Stage: Download descriptor, Error Originates From:SERVER | Correct the Named Query. Ensure that for creating a custom field, \_\_c is appended after the custom field name. |
| Named fetch tree: NFT\_Listing\_Classification evaluation failed. Stage: Evaluating a named fetch tree, Error Originates From: SERVER | In the Named Fetch Tree (NFT) page, check whether the contracts in mobile devices have the same NFT name as in the server. |
| The sync failed to complete, Stage:Executing sync, Error Originates From: SERVER | Check the related Tracked Objects in the Tracked Object page. If you’re using a custom field, ensure that the custom field name is appended with \_\_c. |
| Failed to upload 1record(s), Stage:Uploading tracked objects, Error Originates From:SERVER | Check the user’s permission set to ensure that the user has access to the relevant Tracked Objects. |
| TQException: 9452 -ArgumentError:theFetchTreeName has to be a non-blank String. |   |
| TQException: 9806 -File download skipped due to size is larger than MaxBinaryFileSize limit: 8388608 | Increase the Max File Size from the Mobile Settings page. |